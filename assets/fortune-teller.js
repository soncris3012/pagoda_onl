// Xin Xăm & Gieo Quẻ Quan Thế Âm Bồ Tát - Chùa Online
(function() {
  let currentStick = null;
  let shakeCount = 0;
  let isShaking = false;

  function getRandomStick() {
    const list = window.FORTUNE_STICKS || [];
    if (!list.length) return null;
    const index = Math.floor(Math.random() * list.length);
    return list[index];
  }

  // Xin Keo Âm Dương: 1 sấp 1 ngửa (true), 2 sấp (false), 2 ngửa (false)
  // Quy luật xác suất tâm linh: 65% thành tâm được keo, 35% nhắc nhở giữ tâm thanh tịnh
  function tossKeo() {
    const coin1 = Math.random() < 0.5 ? 'dương' : 'âm'; // dương = ngửa, âm = sấp
    const coin2 = Math.random() < 0.5 ? 'dương' : 'âm';
    const isGranted = (coin1 !== coin2); // 1 sấp 1 ngửa là Đắc Keo

    return {
      coin1,
      coin2,
      isGranted,
      message: isGranted
        ? 'Nhất Âm Nhất Dương: Thánh ý chứng minh, quẻ xăm linh ứng!'
        : (coin1 === 'dương' ? 'Song Dương (Cười): Tâm còn xao động, xin hãy tịnh tâm khấn lại.' : 'Song Âm (Chưa cho): Lòng chưa thanh tịnh, hãy khấn nguyện lại lần nữa.')
    };
  }

  window.FortuneSystem = {
    drawStick() {
      currentStick = getRandomStick();
      return currentStick;
    },

    getStickById(id) {
      const list = window.FORTUNE_STICKS || [];
      return list.find(s => s.id === Number(id)) || list[0];
    },

    tossKeo,

    getCurrentStick: () => currentStick
  };
})();
