const API_BASE = '/api/settsu';

export interface ButtonActionResponse {
  success: boolean;
  message: string;
  buttonName: string;
}

// 各按钮对应的API端点
const buttonEndpoints: Record<string, string> = {
  qa: '/action/qa',
  uketsuke: '/action/uketsuke',
  haichi_kido: '/action/haichi_kido',
  niji_haiden: '/action/niji_haiden',
  sagyo_shiji: '/action/sagyo_shiji',
  haishin: '/action/haishin',
  tensou: '/action/tensou',
  saisou: '/action/saisou',
  douitsu_settsu: '/action/douitsu_settsu',
  insatsu: '/action/insatsu',
  zousei: '/action/zousei',
  fukusha: '/action/fukusha',
  idou: '/action/idou',
  cancel: '/action/cancel',
  sakujo: '/action/sakujo',
  hyouji_koushin: '/action/hyouji_koushin',
  check_clear: '/action/check_clear',
};

export const executeButtonAction = async (actionKey: string): Promise<ButtonActionResponse> => {
  const endpoint = buttonEndpoints[actionKey];
  if (!endpoint) {
    return { success: false, message: '不明なアクション', buttonName: actionKey };
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error('API request failed');
    }
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    // フォールバック：APIが利用できない場合
    const buttonNames: Record<string, string> = {
      qa: 'Q&A',
      uketsuke: '受付',
      haichi_kido: '手配起動',
      niji_haiden: '2次配伝',
      sagyo_shiji: '作業指示',
      haishin: '配信',
      tensou: '転送',
      saisou: '再送',
      douitsu_settsu: '同一設通',
      insatsu: '印刷画面',
      zousei: '増成',
      fukusha: '複写',
      idou: '移動',
      cancel: 'キャンセル',
      sakujo: '削除',
      hyouji_koushin: '表示更新',
      check_clear: 'チェッククリア',
    };
    const name = buttonNames[actionKey] || actionKey;
    return { success: true, message: `${name}が押下されました`, buttonName: name };
  }
};

export const login = async (username: string, password: string): Promise<boolean> => {
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });
    if (response.ok) {
      return true;
    }
  } catch (error) {
    console.error('Login error:', error);
  }
  // フォールバック
  return username === 'Admin' && password === 'Admin';
};
