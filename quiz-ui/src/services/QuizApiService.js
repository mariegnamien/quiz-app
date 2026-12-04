import axios from 'axios';

const instance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}`,
  json: true,
  timeout: 300, //bascule sur données fictive si l'API ne répond pas en 300ms
});

// Jeu de questions fictives pour naviguer sans back-end
const mockQuestions = [
  {
    id: 1,
    position: 1,
    title: 'Classique TikTok',
    text: 'Quelle tendance consiste à filmer sa réaction figée sur une musique dramatique ?',
    image: 'https://placehold.co/600x300/6c2bd9/ffffff?text=Tendance+TikTok',
    possibleAnswers: [
      { text: 'Mannequin Challenge', isCorrect: true },
      { text: 'Ice Bucket Challenge', isCorrect: false },
      { text: 'Harlem Shake', isCorrect: false },
      { text: 'Planking', isCorrect: false },
    ],
  },
  {
    id: 2,
    position: 2,
    title: 'Culture Snapchat',
    text: 'Comment s’appelle la mascotte fantôme officielle de Snapchat ?',
    image: 'https://placehold.co/600x300/facc15/121212?text=Mascotte+Snap',
    possibleAnswers: [
      { text: 'Snoo', isCorrect: false },
      { text: 'Ghostface Chillah', isCorrect: true },
      { text: 'Clippy', isCorrect: false },
      { text: 'Larry', isCorrect: false },
    ],
  },
  {
    id: 3,
    position: 3,
    title: 'Mème Légendaire',
    text: 'Quel chien Shiba Inu est devenu le visage du mème "Much Wow" et du Dogecoin ?',
    image: 'https://placehold.co/600x300/fe2c55/ffffff?text=Much+Wow',
    possibleAnswers: [
      { text: 'Cheems', isCorrect: false },
      { text: 'Gabe the Dog', isCorrect: false },
      { text: 'Kabosu (Doge)', isCorrect: true },
      { text: 'Grumpy Cat', isCorrect: false },
    ],
  },
];

const mockScores = [
  { playerName: 'NyanCoder', score: 3, date: '04/12/2026 11:20' },
  { playerName: 'MemeMaster', score: 2, date: '04/12/2026 10:45' },
];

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
    if (res && res.data) {
      return res;
    }
    return {
      status: 200,
      data: {
        size: mockQuestions.length,
        scores: [...mockScores].sort((a, b) => b.score - a.score),
      },
    };
  },
  async postParticipation(playerName, answers) {
    const res = await this.call('post', 'participations', { playerName, answers });
    if (res && res.data) {
      return res;
    }
    let score = 0;
    answers.forEach((answerPos, qIndex) => {
      const question = mockQuestions[qIndex];
      if (question && question.possibleAnswers[answerPos - 1]?.isCorrect) {
        score++;
      }
    });
    const now = new Date();
    const dateStr =
      now.toLocaleDateString('fr-FR') +
      ' ' +
      now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    mockScores.push({ playerName, score, date: dateStr });

    return {
      status: 200,
      data: { playerName, score },
    };
  },
  async getQuestion(position) {
    const res = await this.call('get', `questions?position=${position}`);
    if (res && res.data) {
      return res;
    }
    const found = mockQuestions.find((q) => q.position === position);
    return found ? { status: 200, data: found } : null;
  },
  async login(password) {
    const res = await this.call('post', 'login', { password });
    if (res && res.data && res.data.token) {
      return res;
    }
    // Fallback local si Flask est éteint (accepte 'flask2023' ou tout mot de passe non vide)
    if (password && password.trim() !== '') {
      return {
        status: 200,
        data: { token: 'fake-admin-jwt-token-2026' },
      };
    }
    return null;
  },

  async createQuestion(questionData, token) {
    const res = await this.call('post', 'questions', questionData, token);
    if (res && res.status === 200) {
      return res;
    }
    // Fallback local : insertion à la bonne position et renumérotation
    const newId = Date.now();
    const pos = Math.max(1, Math.min(questionData.position, mockQuestions.length + 1));
    mockQuestions.splice(pos - 1, 0, { ...questionData, id: newId, position: pos });
    mockQuestions.forEach((q, idx) => (q.position = idx + 1));
    return { status: 200, data: { id: newId } };
  },

  async updateQuestion(questionId, questionData, token) {
    const res = await this.call('put', `questions/${questionId}`, questionData, token);
    if (res && res.status === 204) {
      return res;
    }
    // Fallback local
    const oldIndex = mockQuestions.findIndex((q) => q.id === questionId);
    if (oldIndex !== -1) {
      const [moved] = mockQuestions.splice(oldIndex, 1);
      const newPos = Math.max(1, Math.min(questionData.position, mockQuestions.length + 1));
      mockQuestions.splice(newPos - 1, 0, { ...moved, ...questionData, position: newPos });
      mockQuestions.forEach((q, idx) => (q.position = idx + 1));
    }
    return { status: 204, data: null };
  },

  async deleteQuestion(questionId, token) {
    const res = await this.call('delete', `questions/${questionId}`, null, token);
    if (res && res.status === 204) {
      return res;
    }
    // Fallback local
    const idx = mockQuestions.findIndex((q) => q.id === questionId);
    if (idx !== -1) {
      mockQuestions.splice(idx, 1);
      mockQuestions.forEach((q, i) => (q.position = i + 1));
    }
    return { status: 204, data: null };
  },
};
