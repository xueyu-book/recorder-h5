import { getOpenId, setOpenId } from '@/utils';

/**
 * 用户状态管理
 */
const user = {
  state: {
    openId: getOpenId() || '',
  },
  getters: {
    openId: (state) => state.openId,
  },
  mutations: {
    SET_OPENID: (state, data) => {
      state.openId = data;
      setOpenId(data);
    },
  },
  actions: {
    updateAuth({ commit }, payload) {
      commit('SET_OPENID', payload);
    },
  },
};

export default user;
