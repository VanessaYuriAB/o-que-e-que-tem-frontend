import decideMockOrApi from '../../../shared/utils/helperMockOrApi.js';
import { fakeApi, fakeApiError } from '../../../shared/utils/fakeApi.js';
import apiFetch from '../../../services/api.js';
import FAKE_ERRORS from '../../../shared/constants/mockConfig.js';
import { users, logoutMsg, refreshWithoutUserMsg } from '../../../mocks/fakeAuthDb.js';

/*

- await fakeApiError('...');
Promise.reject envia para o bloco catch

- const { data } = await decideMockOrApi(mockFn, apiFn);
Pq a resposta é configurada como { data: ..., status: ... }, tanto em fakeApi quando em api

- catch (cause) {
Erro HTTP ou de rede
Mantém erros originais da apiFetch (ou fakes), adicionando contexto - cause tem type, status e data/message; o contexto está na mensagem
}

*/

export async function register(newUserData) {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.register) {
        await fakeApiError('mockFn com err = true no register do authService');
      }

      const userExists = users.some((u) => {
        return u.email === newUserData.email;
      });

      if (userExists) {
        await fakeApiError('Falha no authService.register: Usuário já cadastrado', 409);
      }

      users.push({
        _id: 'user-mock',
        userName: newUserData.userName,
        email: newUserData.email,
        tel: newUserData.tel,
        password: newUserData.password,
        role: 'user',
        subscription: false,
        subscriptionDetails: {},
      });

      const { userName, email, tel } = newUserData; // sem senha

      return await fakeApi({ userName, email, tel }, 201);
    };

    const apiFn = async () => {
      return await apiFetch('/auth/register', {
        method: 'POST',
        // header já definido em apiFetch
        reqBody: newUserData, // captura dados do escopo externo via closure
      });
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return typeof data === 'object' ? data : {};
  } catch (cause) {
    throw new Error('Falha no authService.register', { cause });
  }
}

export async function login(credentials) {
  // Servidor cria o cookie e retorna status de sucesso
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.login) {
        await fakeApiError('mockFn com err = true no login do authService');
      }

      const userExists = users.find((u) => {
        return u.email === credentials.email && u.password === credentials.password;
      });

      if (!userExists) {
        await fakeApiError('Falha no authService.login: Credenciais inválidas', 401);
      }

      const {
        _id,
        userName,
        email,
        tel,
        role,
        address,
        number,
        complement,
        district,
        cep,
        infoText,
        subscription,
        subscriptionDetails,
      } = userExists; // dados do usuário a ser logado, sem senha

      const userDataWithoutPassword = {
        _id,
        userName,
        email,
        tel,
        role,
        address,
        number,
        complement,
        district,
        cep,
        infoText,
        subscription,
        subscriptionDetails,
      };

      // Login mock, simulando o cookie de sessão do backend
      // Simula a persistência da sessão > Em produção a sessão é mantida pelo cookie HttpOnly
      // Seta persistência para fakeApi (refresh) > Login cria a sessão
      localStorage.setItem('mockUser', JSON.stringify(userDataWithoutPassword));

      return await fakeApi({ success: true });
    };

    const apiFn = async () => {
      return await apiFetch('/auth/login', {
        method: 'POST',
        // header já definido em apiFetch
        reqBody: credentials, // captura dados do escopo externo via closure
      });
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return typeof data === 'object' ? data : {};
  } catch (cause) {
    throw new Error('Falha no authService.login', { cause });
  }
}

export async function logout() {
  // Avisa o servidor para apagar o cookie
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.logout) {
        await fakeApiError('mockFn com err = true no logout do authService');
      }

      // Remove sessão existente > logout remove a sessão
      // Limpa persistência para fakeApi (refresh)
      localStorage.removeItem('mockUser');

      return await fakeApi(logoutMsg);
    };

    const apiFn = async () => {
      return await apiFetch('/auth/logout', {
        method: 'POST',
        // sem reqBody > sem header > definido em apiFetch
      });
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return typeof data === 'object' ? data : {};
  } catch (cause) {
    throw new Error('Falha no authService.logout', { cause });
  }
}

export async function refresh() {
  // Servidor valida o cookie e retorna o user
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.refresh) {
        await fakeApiError('mockFn com err = true no refresh do authService');
      }

      // Recupera sessão existente > refresh apenas lê a sessão para validação, simulando o cookie httpOnly
      // Busca persistência para fakeApi (refresh)
      const fakeUserStoraged = localStorage.getItem('mockUser');

      if (!fakeUserStoraged) {
        await fakeApiError(refreshWithoutUserMsg, 401);
      }

      return await fakeApi(JSON.parse(fakeUserStoraged));
    };

    const apiFn = async () => {
      return await apiFetch('/auth/me'); // sem parâmetros de 'options' pq é um GET
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return typeof data === 'object' ? data : {};
  } catch (cause) {
    throw new Error('Falha no authService.refresh', { cause });
  }
}
