import { Team, INITIAL_TEAMS } from '../types';

const BIN_ID = '698855ceae596e708f1a2369';
const API_KEY = '$2a$10$syQBaKxl5MHAsvAGqvYLZugX/krD6IcnPAbKzBakQf1aMSTlCTc0q'; 

// Если ключи пустые, используется локальное хранилище браузера (только для одного устройства)
const IS_CLOUD_ENABLED = BIN_ID.length > 0 && API_KEY.length > 0;

export const loadTeams = async (): Promise<Team[]> => {
  if (IS_CLOUD_ENABLED) {
    try {
      const response = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
        method: 'GET',
        headers: {
          'X-Master-Key': API_KEY,
          'X-Bin-Meta': 'false' // Получить только данные без мета-информации
        }
      });
      
      if (response.ok) {
        const data = await response.json();
        // Проверка валидности данных
        if (Array.isArray(data) && data.length > 0) {
            return data as Team[];
        }
      }
    } catch (error) {
      console.error("Ошибка загрузки из облака:", error);
    }
  }

  // Fallback: Локальное хранилище
  const saved = localStorage.getItem('shaip_teams_data_v5');
  return saved ? JSON.parse(saved) : INITIAL_TEAMS;
};

export const saveTeams = async (teams: Team[]) => {
  // Всегда сохраняем локально для быстродействия
  localStorage.setItem('shaip_teams_data_v5', JSON.stringify(teams));

  if (IS_CLOUD_ENABLED) {
    try {
      await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Master-Key': API_KEY
        },
        body: JSON.stringify(teams)
      });
    } catch (error) {
      console.error("Ошибка сохранения в облако:", error);
    }
  }
};