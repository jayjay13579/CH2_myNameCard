// 1단계. 회원 정보 출력

// 1-1 변수 선언
const name = "이수영";
const ageText = "17";
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

// 1-2 출력
console.log(
  `회원 : ${name} / 나이 : ${ageText}세 / 강좌 : ${course} (${day}요일)`,
);

// 2단계. 나이 구분과 기본 요금

// 2-1 type 설정 및 비교
const age = Number(ageText);
console.log(typeof ageText, typeof age);

// 2-2 기본요금(if문)
// 연령별 기본 요금 : 19세 이하 청소년 40,000원 / 20~64세 성인 60,000원 / 65세 이상 경로 30,000원

let baseFee;
let ageGroup;

if (age <= 19) {
  baseFee = 40000;
  ageGroup = "청소년";
} else if (age <= 64) {
  baseFee = 60000;
  ageGroup = "성인";
} else {
  baseFee = 30000;
  ageGroup = "경로";
}

console.log(`구분 : ${ageGroup} / 기본 요금 : ${baseFee}원`);

// 3단계. 주말반과 할인(switch)

// 3-1 주말반 추가 요금 산정
// 주말반 추가 요금 : 토·일요일 5,000원 추가

let extraFee;
let classday;

switch (day) {
  case "토":
  case "일":
    extraFee = 5000;
    classday = "주말반";
    break;
  default:
    extraFee = 0;
    classday = "평일반";
}

// 3-2 할인 적용

let fee = baseFee + extraFee;

// 회원 할인 : 기본 요금과 추가 요금의 합계에서 10% 할인 후 반올림
// 쿠폰 할인 : 회원이면서 쿠폰이 있으면 5,000원 추가 할인

if (isMember == true) {
  if (hasCoupon == true) fee = Math.round(fee * 0.9) - 5000;
  else fee = Math.round(fee * 0.9);
}

// 3-3 회원, 비회원 표기 삼항 연산자
const memberStatus = isMember == true ? "회원" : "비회원";

console.log(`${course} ${classday} · ${memberStatus} → 월 수강료 ${fee}원`);

// 4단계. 누적 수강료

// 4-1. 1~6 개월 누적 수강료

let months;

let total = 0;

for (months = 1; months <= 6; months++) {
  total += fee;
  console.log(`${months}개월 : ${total}원`);
}

// 4-2. 누적 금액이 300,000원 이상이 되는 첫 달을 찾기
// total = 0, months = 0에서 다시 시작하여 while로 세요.

months = 0;

total = 0;

while (total < 300000) {
  total += fee;
  months++;
}

console.log(`${months}개월째에 누적 ${total}원으로 30만원 이상이 됩니다.`);

// 5단계. 수강생 명단을 배열로 - fee함수 필요해보이는 부분빼고 나머지만 작성

const members = [
  ["이수영", "17", "토", true, true],
  ["김칸트", "30", "화", true, false],
  ["박건강", "70", "일", false, true],
  ["최하늘", "45", "수", false, false],
  ["정우주", "abc", "월", false, false],
];

console.table(members);

// let memberFee;

// for (const m of members) {
//   isMember = m[3];
//   hasCoupon = m[4];
//   console.log(`${m[0]} : ${fee}`);
// }

let weekendCount = 0;

for (const m of members) {
  if (Number.isNaN(Number(m[1])) == true) {
    console.log(`${m[0]}: 나이를 확인해주세요.`);
    continue;
  }
  console.log(`${m[0]}: ${fee}`); // 함수 필요
  if ((m[2] == "토") | (m[2] == "일")) ++weekendCount;
}

console.log(`주말반 수강생 : ${weekendCount}명`);
