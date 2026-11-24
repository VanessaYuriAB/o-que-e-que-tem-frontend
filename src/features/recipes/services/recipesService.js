import apiFetch from '../../../services/api.js';
import decideMockOrApi from '../../../shared/utils/helperMockOrApi.js';
import FAKE_ERRORS from '../../../shared/constants/mockConfig.js';
import { fakeApi, fakeApiError } from '../../../shared/utils/fakeApi.js';
import todayRecipesDb from '../../../mocks/fakeTodayRecipesDb.js';

export async function getTodayRecipes() {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.getTodayRecipes) {
        return await fakeApiError('mockFn com err = true no getTodayRecipes do recipesService');
      }

      return await fakeApi(todayRecipesDb);
    };

    const apiFn = async () => {
      return await apiFetch('/recipes/today');
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return Array.isArray(data) ? data : [];
  } catch (cause) {
    throw new Error('Falha no recipesService.getTodayRecipes', { cause });
  }
}

export async function getSearchRecipes(searchData) {
  try {
    const mockFn = async () => {
      if (FAKE_ERRORS.getSearchRecipes) {
        return await fakeApiError('mockFn com err = true no getSearchRecipes do recipesService');
      }

      return await fakeApi([
        {
          _id: 1,
          title: searchData,
          category: searchData,
          description: searchData,
          prepTime: 40,
          servings: 4,
          difficulty: 'Fácil',
          ingredients: [
            {
              _id: 1,
              name: 'Ingrediente 1',
              quantity: '2 colheres de sopa',
            },
            {
              _id: 2,
              name: 'Ingrediente 2',
              quantity: '1 litro',
            },
            {
              _id: 3,
              name: 'Ingrediente 3',
              quantity: 'a gosto',
            },
          ],
          instructions: ['Instrução 1', 'Instrução 2'],
        },

        {
          _id: 2,
          title: 'Sopa de Frango com Milho Verde e Macarrão',
          category: 'sopa',
          description:
            'Sopa prática do dia a dia com caldo dourado de milho, frango desfiado e massa cabelo-de-anjo.',
          prepTime: 30,
          servings: 4,
          difficulty: 'Fácil',
          ingredients: [
            { _id: 1, name: 'Peito de frango cozido e desfiado', quantity: '300 g' },
            { _id: 2, name: 'Milho verde escorrido', quantity: '1 lata' },
            { _id: 3, name: 'Macarrão cabelo-de-anjo', quantity: '1 ninho' },
            { _id: 4, name: 'Caldo de frango', quantity: '1 litro' },
            { _id: 5, name: 'Cúrcuma em pó', quantity: '1/2 colher de chá' },
            { _id: 6, name: 'Cheiro-verde', quantity: 'a gosto' },
          ],
          instructions: [
            'Bata metade do milho verde com 1 xícara do caldo de frango no liquidificador.',
            'Despeje na panela junto com o restante do caldo, a cúrcuma, o frango desfiado e o milho inteiro.',
            'Quando ferver, quebre o macarrão cabelo-de-anjo e cozinhe por 4 minutos.',
            'Finalize com cheiro-verde e sirva imediatamente.',
          ],
        },

        {
          _id: 3,
          title: 'Creme de Grão-de-Bico com Limão e Tahine',
          category: 'creme',
          description:
            'Versão quente e cremosa inspirada no homus, finalizada com páprica e azeite.',
          prepTime: 25,
          servings: 4,
          difficulty: 'Fácil',
          ingredients: [
            { _id: 1, name: 'Grão-de-bico cozido', quantity: '3 xícaras' },
            { _id: 2, name: 'Tahine (pasta de gergelim)', quantity: '2 colheres de sopa' },
            { _id: 3, name: 'Suco de limão', quantity: '2 colheres de sopa' },
            { _id: 4, name: 'Alho picado', quantity: '2 dentes' },
            { _id: 5, name: 'Caldo de legumes', quantity: '700 ml' },
          ],
          instructions: [
            'Refogue o alho no azeite, junte o grão-de-bico e o caldo de legumes e ferva por 10 minutos.',
            'Bata tudo no liquidificador com o tahine e o suco de limão até ficar bem liso.',
            'Volte à panela para aquecer, ajuste o sal e sirva com páprica doce e azeite.',
          ],
        },

        {
          _id: 4,
          title: 'Patê de Peito de Peru com Abacaxi',
          category: 'pate',
          description:
            'Opção agridoce refrescante de ricota e peito de peru com pedacinhos de abacaxi e hortelã.',
          prepTime: 15,
          servings: 6,
          difficulty: 'Fácil',
          ingredients: [
            { _id: 1, name: 'Peito de peru defumado picado', quantity: '150g' },
            { _id: 2, name: 'Ricota fresca', quantity: '150g' },
            { _id: 3, name: 'Abacaxi picado em cubinhos', quantity: '1/2 xícara' },
            { _id: 4, name: 'Iogurte natural desnatado', quantity: '3 colheres de sopa' },
            { _id: 5, name: 'Sal e hortelã picada', quantity: 'a gosto' },
          ],
          instructions: [
            'Escorra bem o caldo do abacaxi picado para não aguardar o patê.',
            'Bata o peito de peru, a ricota e o iogurte no processador até obter um creme.',
            'Incorpore os cubinhos de abacaxi e a hortelã delicadamente com uma colher.',
          ],
        },
      ]);
    };

    const apiFn = async () => {
      return await apiFetch(`/recipes?search=${encodeURIComponent(searchData)}`);
    };

    const { data } = await decideMockOrApi(mockFn, apiFn);

    return Array.isArray(data) ? data : [];
  } catch (cause) {
    throw new Error('Falha no recipesService.getSearchRecipes', { cause });
  }
}
