let isRunning = false;
let totalSeconds = 0;
let remainingSeconds = 0;
let intervalId = null;

const hoursInput = document.getElementById("hours");
const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");
const startBtn = document.querySelector(".btn-start");
const pauseBtn = document.querySelector(".btn-pause");
const resetBtn = document.querySelector(".btn-reset");

function updateFromInputs() {
  const hours = parseInt(hoursInput.value) || 0;
  const minutes = parseInt(minutesInput.value) || 0;
  const seconds = parseInt(secondsInput.value) || 0;

  totalSeconds = hours * 3600 + minutes * 60 + seconds;
  remainingSeconds = totalSeconds;
}

// 화면 반영
// 만약, 3661초라면?
// -> 시간은 3600으로 나눠야 하는데 딱 떨어지지 않으니 소수점 버림 처리하기(floor() 써야함)

function renderByRemaining() {
  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  hoursInput.value = String(hours).padStart(2, "0");
  minutesInput.value = String(minutes).padStart(2, "0");
  secondsInput.value = String(seconds).padStart(2, "0");
}

// 타이머 시작 함수
function start() {
  if (isRunning) return;

  // 입력값 다시 계산
  updateFromInputs();

  if (remainingSeconds <= 0) {
    alert("시간을 입력해주세요!");
    return;
  }

  isRunning = true;
  startBtn.style.display = "none";
  pauseBtn.style.display = "inline-block";

  intervalId = setInterval(() => {
    remainingSeconds -= 1;
    renderByRemaining();
    if (remainingSeconds <= 0) {
      reset();
      alert("시간이 완료되었습니다!");
    }
  }, 1000);
}

// 타이머 일시정지 함수
function pause() {
  if (!isRunning) return;
  isRunning = false;
  clearInterval(intervalId);

  startBtn.style.display = "inline-block";
  pauseBtn.style.display = "none";
}

// 타이머 리셋 함수
function reset() {
  isRunning = false;
  clearInterval(intervalId);

  // 입력값을 00으로 초기화
  hoursInput.value = "00";
  minutesInput.value = "00";
  secondsInput.value = "00";

  // 시간 재계산
  updateFromInputs();
  renderByRemaining();

  // 버튼 다시 돌리기
  startBtn.style.display = "inline-block";
  pauseBtn.style.display = "none";
}

// 버튼 이벤트 연결
startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
resetBtn.addEventListener("click", reset);

// 각 입력 필드에 제한 적용
limitInput(hoursInput, 99); // 시간: 23시간일 필요 없을 것 같아 99시간으로 설정
limitInput(minutesInput, 59); // 분: 0-59
limitInput(secondsInput, 59); // 초: 0-59

// 초기화
updateFromInputs();
renderByRemaining();
