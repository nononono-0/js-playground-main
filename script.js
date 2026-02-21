document.addEventListener("DOMContentLoaded", () => {
  // вот это лучше вам не трогать, внутри тултипов оставил подсказки к выполнению задач
  enableTooltips();

  //Задача 17
  let block_size = 100;
  let spawn_int = 1000;
  function createDiv(x, y) {
    let div = document.createElement("div");
    div.className = "target-div";
    div.style.left = `${x}px`
    div.style.top = `${y}px`
    return div;
  }
  function task17() {
    let area = document.querySelector('[data-js="t17-area"]');
    setInterval(() => {
      let maxX = Math.max(0, area.clientWidth - block_size);
      let maxY = Math.max(0, area.clientHeight - block_size);
      // area.getBoundingClientRect.width;
      let xPosition = Math.floor(Math.random() * maxX);
      let yPosition = Math.floor(Math.random() * maxY);
      let block = createDiv(xPosition, yPosition);
      area.appendChild(block);
    }, spawn_int);
  }
  task17();

  //Задача 1
  const t1Btn = document.querySelector('[data-js="t1-btn"]');
  const t1Hex = document.querySelector('[data-js="t1-hex"]');

  t1Btn.addEventListener('click', () => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    const hex = '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
    t1Btn.style.backgroundColor = hex;
    t1Hex.textContent = hex;
  });

  //Задача 2
  const t2Input = document.querySelector('[data-js="t2-input"]');
  const t2Count = document.querySelector('[data-js="t2-count"]');

  t2Input.addEventListener('input', () => {
    const length = t2Input.value.length;
    t2Count.textContent = length;
  });

  //Задача 3
  const t3Input = document.querySelector('[data-js="t3-input"]');
  const t3Add = document.querySelector('[data-js="t3-add"]');
  const t3List = document.querySelector('[data-js="t3-list"]');

  t3Add.addEventListener('click', () => {
    const text = t3Input.value.trim();
    if (text === '') {
      alert('Введите текст!');
      return;
    }
    const li = document.createElement('li');
    li.textContent = text;
    t3List.appendChild(li);
    t3Input.value = '';
  });

  //Задача 4
  const t4Minus = document.querySelector('[data-js="t4-minus"]');
  const t4Plus = document.querySelector('[data-js="t4-plus"]');
  const t4Reset = document.querySelector('[data-js="t4-reset"]');
  const t4Out = document.querySelector('[data-js="t4-out"]');
  let count4 = 0;

  const updateCounter4 = () => {
    t4Out.textContent = count4;
  };

  t4Plus.addEventListener('click', () => {
    count4++;
    updateCounter4();
  });

  t4Minus.addEventListener('click', () => {
    count4--;
    updateCounter4();
  });

  t4Reset.addEventListener('click', () => {
    count4 = 0;
    updateCounter4();
  });

  //Задача 5
  const t5Open = document.querySelector('[data-js="t5-open"]');
  const t5Modal = document.querySelector('[data-js="t5-modal"]');
  const t5Close = document.querySelector('[data-js="t5-close"]');
  const t5Backdrop = document.querySelector('[data-js="t5-backdrop"]');

  function openModal5() {
    t5Modal.hidden = false;
  }

  function closeModal5() {
    t5Modal.hidden = true;
  }

  t5Open.addEventListener('click', openModal5);
  t5Close.addEventListener('click', closeModal5);
  t5Backdrop.addEventListener('click', closeModal5);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !t5Modal.hidden) {
      closeModal5();
    }
  });

  //Задача 6
  const tabsContainer = document.querySelector('[data-js="t6-tabs"]');
  const tabButtons = tabsContainer.querySelectorAll('[role="tablist"] .tab');
  const panes = tabsContainer.querySelectorAll('.pane');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      tabButtons.forEach(btn => btn.classList.remove('is-active'));
      panes.forEach(pane => pane.classList.remove('is-active'));

      button.classList.add('is-active');

      const tabId = button.dataset.tab;
      const activePane = tabsContainer.querySelector(`.pane[data-pane="${tabId}"]`);
      if (activePane) {
        activePane.classList.add('is-active');
      }
    });
  });

  //Задача 7
  const t7Input = document.querySelector('[data-js="t7-input"]');
  const t7Run = document.querySelector('[data-js="t7-run"]');
  const t7Out = document.querySelector('[data-js="t7-out"]');

  t7Run.addEventListener('click', () => {
    const original = t7Input.value;
    const reversed = original.split('').reverse().join('');
    t7Out.textContent = reversed || '—';
  });

  //Задача 8
  const t8A = document.querySelector('[data-js="t8-a"]');
  const t8B = document.querySelector('[data-js="t8-b"]');
  const t8Add = document.querySelector('[data-js="t8-add"]');
  const t8Mul = document.querySelector('[data-js="t8-mul"]');
  const t8Out = document.querySelector('[data-js="t8-out"]');

  function calculate8(operation) {
    const a = parseFloat(t8A.value);
    const b = parseFloat(t8B.value);
    let result;

    if (isNaN(a) || isNaN(b)) {
      result = 'лол';
    } else if (operation === 'add') {
      result = a + b;
    } else if (operation === 'mul') {
      result = a * b;
    }
    t8Out.textContent = result;
  }

  t8Add.addEventListener('click', () => calculate8('add'));
  t8Mul.addEventListener('click', () => calculate8('mul'));

  //Задача 9
  const t9Toggle = document.querySelector('[data-js="t9-toggle"]');
  const t9Text = document.querySelector('[data-js="t9-text"]');

  t9Toggle.addEventListener('click', () => {
    if (t9Text.hidden) {
      t9Text.hidden = false;
      t9Toggle.textContent = 'Скрыть';
    } else {
      t9Text.hidden = true;
      t9Toggle.textContent = 'Показать';
    }
  });

  //Задача 10
  const t10Range = document.querySelector('[data-js="t10-range"]');
  const t10Out = document.querySelector('[data-js="t10-out"]');
  const t10Box = document.querySelector('[data-js="t10-box"]');

  t10Range.addEventListener('input', () => {
    const size = t10Range.value;
    t10Out.textContent = size + 'px';
    t10Box.style.width = size + 'px';
    t10Box.style.height = size + 'px';
  });

  //Задача 11
  const t11Seconds = document.querySelector('[data-js="t11-seconds"]');
  const t11Start = document.querySelector('[data-js="t11-start"]');
  const t11Stop = document.querySelector('[data-js="t11-stop"]');
  const t11Out = document.querySelector('[data-js="t11-out"]');
  let timer11 = null;
  let currentSeconds11 = 0;

  function updateTimerDisplay11() {
    t11Out.textContent = currentSeconds11;
  }

  t11Start.addEventListener('click', () => {
    if (timer11) {
      clearInterval(timer11);
      timer11 = null;
    }

    let startValue = parseInt(t11Seconds.value);
    if (isNaN(startValue) || startValue <= 0) {
      alert('Введите положительное число секунд');
      return;
    }

    currentSeconds11 = startValue;
    updateTimerDisplay11();

    timer11 = setInterval(() => {
      currentSeconds11--;
      updateTimerDisplay11();

      if (currentSeconds11 <= 0) {
        clearInterval(timer11);
        timer11 = null;
        t11Out.textContent = '0';
      }
    }, 1000);
  });

  t11Stop.addEventListener('click', () => {
    if (timer11) {
      clearInterval(timer11);
      timer11 = null;
    }
  });

  //Задача 12
  const t12Plus = document.querySelector('[data-js="t12-plus"]');
  const t12Label = document.querySelector('[data-js="t12-label"]');
  const t12Bar = document.querySelector('[data-js="t12-bar"]');
  let progress12 = 0;

  t12Plus.addEventListener('click', () => {
    if (progress12 < 100) {
      progress12 = Math.min(progress12 + 10, 100);
      t12Bar.style.width = progress12 + '%';
      t12Label.textContent = progress12 + '%';
    }
  });

  //Задача 13
  const t13Input = document.querySelector('[data-js="t13-input"]');
  const t13Out = document.querySelector('[data-js="t13-out"]');

  document.addEventListener('keydown', (e) => {
    if (e.key === 'k' && e.ctrlKey) {
      e.preventDefault(); 
      t13Input.value = '';
      t13Out.textContent = 'Поле очищено (Ctrl+K)';
    } else if (e.key === 'Escape') {
      t13Input.blur();
      t13Out.textContent = 'Фокус снят (Escape)';
    }
  });

  //Задача 14
  const t14Next = document.querySelector('[data-js="t14-next"]');
  const t14Out = document.querySelector('[data-js="t14-out"]');
  const quotes14 = [
    "Работа не волк. Никто не волк. Только волк — волк.",
    "Настоящий мужчина, как ковер тети Зины — с каждым годом лысеет.",
    "Если закрыть глаза, становится темно.",
    "В Риме был, а папы не видал.",
    "Кто рано встает — тому весь день спать хочется.",
    "Если ты смелый, ловкий и очень сексуальный — иди домой, ты пьян."
  ];

  t14Next.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * quotes14.length);
    t14Out.textContent = quotes14[randomIndex];
  });

  //Задача 15
  const t15Item = document.querySelector('[data-js="t15-item"]');
  const t15Area = document.querySelector('[data-js="t15-area"]');
  const t15Coords = document.querySelector('[data-js="t15-coords"]');
  let isDragging15 = false;
  let offsetX15 = 0, offsetY15 = 0;

  t15Item.addEventListener('mousedown', (e) => {
    e.preventDefault();
    isDragging15 = true;

    const rect = t15Item.getBoundingClientRect();
    offsetX15 = e.clientX - rect.left;
    offsetY15 = e.clientY - rect.top;

    t15Item.style.cursor = 'grabbing';
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging15) return;

    const areaRect = t15Area.getBoundingClientRect();
    let newLeft = e.clientX - areaRect.left - offsetX15;
    let newTop = e.clientY - areaRect.top - offsetY15;

    const maxLeft = t15Area.clientWidth - t15Item.offsetWidth;
    const maxTop = t15Area.clientHeight - t15Item.offsetHeight;
    newLeft = Math.max(0, Math.min(newLeft, maxLeft));
    newTop = Math.max(0, Math.min(newTop, maxTop));

    t15Item.style.left = newLeft + 'px';
    t15Item.style.top = newTop + 'px';

    t15Coords.textContent = `x: ${Math.round(newLeft)}px, y: ${Math.round(newTop)}px`;
  });

  document.addEventListener('mouseup', () => {
    if (isDragging15) {
      isDragging15 = false;
      t15Item.style.cursor = 'move';
    }
  });

  //Задача 16
  const t16Animate = document.querySelector('[data-js="t16-animate"]');
  const t16Box = document.querySelector('[data-js="t16-box"]');

  t16Animate.addEventListener('click', () => {
    t16Box.classList.add('is-bouncing');
    setTimeout(() => {
      t16Box.classList.remove('is-bouncing');
    }, 1000);
  });

  //Задача 18
  const t18Area = document.querySelector('[data-js="t18-area"]');
  let animationFrame18 = null;
  let blocks18 = [];
  let lastSpawn18 = 0;
  const BLOCK_SIZE = 100;
  const SPAWN_INTERVAL = 1000;

  function spawnBlock18() {
    const areaWidth = t18Area.clientWidth;
    const areaHeight = t18Area.clientHeight;

    const block = document.createElement('div');
    block.className = 'target-div';
    block.style.backgroundColor = 'green';
    block.style.position = 'absolute';
    block.style.width = BLOCK_SIZE + 'px';
    block.style.height = BLOCK_SIZE + 'px';

    const y = 100;
    block.style.top = y + 'px';
    block.style.left = areaWidth + 'px';

    t18Area.appendChild(block);

    blocks18.push({
      element: block,
      x: areaWidth,
      y: y,
      width: BLOCK_SIZE,
      height: BLOCK_SIZE
    });
  }

  function updateBlocks18() {
    const areaWidth = t18Area.clientWidth;

    for (let i = blocks18.length - 1; i >= 0; i--) {
      const blockData = blocks18[i];
      blockData.x -= 2;

      if (blockData.x + blockData.width < 0) {
        blockData.element.remove();
        blocks18.splice(i, 1);
      } else {
        blockData.element.style.left = blockData.x + 'px';
      }
    }

    animationFrame18 = requestAnimationFrame(updateBlocks18);
  }

  if (t18Area) {
    if (window.spawnInterval18) clearInterval(window.spawnInterval18);
    if (animationFrame18) cancelAnimationFrame(animationFrame18);
    blocks18 = [];

    window.spawnInterval18 = setInterval(spawnBlock18, SPAWN_INTERVAL);
    updateBlocks18();
  }

  //Задача 19
  const t19Area = document.querySelector('[data-js="t19-area"]');
  let animationFrame19 = null;
  let blocks19 = [];
  let lastSpawn19 = 0;

  function spawnBlock19() {
    const areaWidth = t19Area.clientWidth;
    const areaHeight = t19Area.clientHeight;

    const maxY = Math.max(0, areaHeight - BLOCK_SIZE);
    const y = Math.floor(Math.random() * maxY);

    const block = document.createElement('div');
    block.className = 'target-div';
    block.style.backgroundColor = 'purple';
    block.style.position = 'absolute';
    block.style.width = BLOCK_SIZE + 'px';
    block.style.height = BLOCK_SIZE + 'px';
    block.style.top = y + 'px';
    block.style.left = areaWidth + 'px';

    t19Area.appendChild(block);

    blocks19.push({
      element: block,
      x: areaWidth,
      y: y,
      width: BLOCK_SIZE,
      height: BLOCK_SIZE
    });
  }

  function updateBlocks19() {
    const areaWidth = t19Area.clientWidth;

    for (let i = blocks19.length - 1; i >= 0; i--) {
      const blockData = blocks19[i];
      blockData.x -= 3;

      if (blockData.x + blockData.width < 0) {
        blockData.element.remove();
        blocks19.splice(i, 1);
      } else {
        blockData.element.style.left = blockData.x + 'px';
      }
    }

    animationFrame19 = requestAnimationFrame(updateBlocks19);
  }

  if (t19Area) {
    if (window.spawnInterval19) clearInterval(window.spawnInterval19);
    if (animationFrame19) cancelAnimationFrame(animationFrame19);
    blocks19 = [];

    window.spawnInterval19 = setInterval(spawnBlock19, SPAWN_INTERVAL);
    updateBlocks19();
  }

  //Задача 20
  const t20Area = document.querySelector('[data-js="t20-area"]');
  const t20Score = document.querySelector('[data-js="t20-score"]');
  let score20 = 0;
  let spawnInterval20 = null;

  function spawnBlock20() {
    const areaWidth = t20Area.clientWidth;
    const areaHeight = t20Area.clientHeight;
    const maxX = Math.max(0, areaWidth - BLOCK_SIZE);
    const maxY = Math.max(0, areaHeight - BLOCK_SIZE);
    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * maxY);

    const block = document.createElement('div');
    block.className = 'target-div';
    block.style.backgroundColor = 'orange';
    block.style.position = 'absolute';
    block.style.width = BLOCK_SIZE + 'px';
    block.style.height = BLOCK_SIZE + 'px';
    block.style.left = x + 'px';
    block.style.top = y + 'px';
    block.style.cursor = 'pointer';

    block.addEventListener('click', function clickHandler() {
      score20++;
      t20Score.textContent = score20;
      this.remove();
    });

    t20Area.appendChild(block);
  }

  if (t20Area) {
    if (spawnInterval20) clearInterval(spawnInterval20);
    t20Area.innerHTML = '';
    score20 = 0;
    t20Score.textContent = '0';

    spawnInterval20 = setInterval(spawnBlock20, 800);
  }

  //Задача 21
  const t21Area = document.querySelector('[data-js="t21-area"]');
  const t21Score = document.querySelector('[data-js="t21-score"]');
  const t21Lives = document.querySelector('[data-js="t21-lives"]');
  const t21GameOver = document.querySelector('[data-js="t21-game-over"]');
  const t21Restart = document.querySelector('[data-js="t21-restart"]');

  let score21 = 0;
  let lives21 = 3;
  let blocks21 = [];
  let animationFrame21 = null;
  let spawnInterval21 = null;
  let gameActive21 = false;

  function updateUI21() {
    t21Score.textContent = score21;
    t21Lives.textContent = lives21;
  }

  function endGame21() {
    gameActive21 = false;
    if (spawnInterval21) clearInterval(spawnInterval21);
    if (animationFrame21) cancelAnimationFrame(animationFrame21);

    blocks21.forEach(blockData => blockData.element.remove());
    blocks21 = [];

    t21GameOver.hidden = false;
  }

  function spawnBlock21() {
    if (!gameActive21) return;

    const areaWidth = t21Area.clientWidth;
    const areaHeight = t21Area.clientHeight;
    const maxY = Math.max(0, areaHeight - BLOCK_SIZE);
    const y = Math.floor(Math.random() * maxY);

    const block = document.createElement('div');
    block.className = 'target-div';
    block.style.backgroundColor = 'red';
    block.style.position = 'absolute';
    block.style.width = BLOCK_SIZE + 'px';
    block.style.height = BLOCK_SIZE + 'px';
    block.style.top = y + 'px';
    block.style.left = areaWidth + 'px';

    t21Area.appendChild(block);

    blocks21.push({
      element: block,
      x: areaWidth,
      y: y,
      width: BLOCK_SIZE,
      height: BLOCK_SIZE
    });

    block.addEventListener('click', function clickHandler() {
      if (!gameActive21) return;
      score21++;
      updateUI21();
      this.remove();
      const index = blocks21.findIndex(b => b.element === this);
      if (index !== -1) blocks21.splice(index, 1);
    });
  }

  function updateBlocks21() {
    if (!gameActive21) {
      if (animationFrame21) {
        cancelAnimationFrame(animationFrame21);
        animationFrame21 = null;
      }
      return;
    }

    const areaWidth = t21Area.clientWidth;

    for (let i = blocks21.length - 1; i >= 0; i--) {
      const blockData = blocks21[i];
      blockData.x -= 5;

      if (blockData.x + blockData.width < 0) {
        blockData.element.remove();
        blocks21.splice(i, 1);
        lives21--;
        updateUI21();

        if (lives21 <= 0) {
          endGame21();
          return;
        }
      } else {
        blockData.element.style.left = blockData.x + 'px';
      }
    }

    if (gameActive21) {
      animationFrame21 = requestAnimationFrame(updateBlocks21);
    }
  }

  function startGame21() {
    if (spawnInterval21) clearInterval(spawnInterval21);
    if (animationFrame21) cancelAnimationFrame(animationFrame21);
    blocks21.forEach(blockData => blockData.element.remove());
    blocks21 = [];

    score21 = 0;
    lives21 = 3;
    gameActive21 = true;
    t21GameOver.hidden = true;
    updateUI21();

    spawnInterval21 = setInterval(() => spawnBlock21(), 500);
    updateBlocks21();
  }

  if (t21Area) {
    t21Restart.addEventListener('click', startGame21);
    startGame21();
  }
});