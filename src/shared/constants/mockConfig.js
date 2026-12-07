const FAKE_ERRORS = {
  register: false,
  login: false,
  logout: false,
  refresh: false,

  updateUserProfile: false,
  updateSubscriptionProfile: false,
  getOrdersByUserId: false,
  getSubscriptionOrdersByUserId: false,
  getMessagesByUserId: false,

  getMenu: false,
  addItemToCart: false,
  removeItemToCart: false,

  setCartData: false,

  sendOrderToServer: false,
  sendSubscriptionOrderToServer: false,

  getOrderByNumber: false,
  getSubscriptionOrderByNumber: false,

  subscribe: false,

  sendUserMessage: false,

  sendPartnerEntry: false,

  getTodayRecipes: false,
  getSearchRecipes: false,

  getOrdersByTodayAndTomorrow: false,
  getSubscriptionOrdersByTodayAndTomorrow: false,

  confirmOrderStatus: false,

  registerNewProduct: false,
  getAllProducts: false,
  removeProduct: false,

  getMsgsToReply: false,
  replyMessage: false,
};

export default FAKE_ERRORS;
