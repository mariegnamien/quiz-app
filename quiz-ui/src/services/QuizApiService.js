import axios from 'axios';

const instance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}`,
  json: true,
});

export default {
  async call(method, resource, data = null, token = null) {
    var headers = {
      'Content-Type': 'application/json',
    };
    if (token != null) {
      headers.authorization = 'Bearer ' + token;
    }

    return instance({
      method,
      headers: headers,
      url: resource,
      data,
    })
      .then((response) => {
        return { status: response.status, data: response.data };
      })
      .catch((error) => {
        console.warn('API non joignable, bascule sur les données fictives :', error.message);
        return null;
      });
  },
  async getQuizInfo() {
    const res = await this.call('get', 'quiz-info');
    // Si l'API Flask répond, on renvoie ses vraies données :
    if (res && res.data) {
      return res;
    }
    // Sinon, données fictives pour tester la navigation front-end :
    return {
      status: 200,
      data: {
        size: 10,
        scores: [
          { playerName: 'NyanCoder', score: 9, date: '04/12/2026 11:20' },
          { playerName: 'MemeMaster', score: 8, date: '04/12/2026 10:45' },
          { playerName: 'TikTokKing', score: 6, date: '04/12/2026 09:30' },
        ],
      },
    };
  },
  getQuestion(position) {
    // not implemented
  },
};
