// 5번 요금 규칙을 함수로 나누기

console.log(`호이스팅 확인 : ${getBaseFee(17)}원`);
// 호이스팅 확인 : 40000

function getBaseFee(age) {
  if (Number.isNaN(Number(age))) return null;

  let baseFee;

  if (age <= 19) {
    baseFee = 40000;
  } else if (age <= 64) {
    baseFee = 60000;
  } else {
    baseFee = 30000;
  }
  return baseFee;
}

function getWeekendFee(day) {
  let WeekendFee;
  switch (day) {
    case "토":
    case "일":
      WeekendFee = 5000;
      return WeekendFee;
    default:
      WeekendFee = 0;
      return WeekendFee;
  }
}

const applyDiscount = (fee, isMember, hasCoupon = false) => {
  if (!isMember) return fee;
  else {
    return hasCoupon ? Math.round(fee * 0.9) - 5000 : Math.round(fee * 0.9);
  }
};

function calcFee(ageText, day, isMember, hasCoupon) {
  if (getBaseFee(ageText) === null) return null;
  let fee = getBaseFee(ageText) + getWeekendFee(day);
  return applyDiscount(fee, isMember, hasCoupon);
}

console.log(`이수영 : ${calcFee("17", "토", true, true)}원`);
console.log(`김칸트 : ${calcFee("30", "화", true)}원`);
console.log(
  `정우주 : ${calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요."}`,
);

// 6번 객체배열과 콜백으로 명단 처리하기

const members = [
  { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
  {
    name: "김칸트",
    ageText: "30",
    day: "화",
    isMember: true,
    hasCoupon: false,
  },
  {
    name: "박건강",
    ageText: "70",
    day: "일",
    isMember: false,
    hasCoupon: true,
  },
  {
    name: "최하늘",
    ageText: "45",
    day: "수",
    isMember: false,
    hasCoupon: false,
  },
];

members.push({
  name: "정우주",
  ageText: "abc",
  day: "월",
  isMember: false,
  hasCoupon: false,
});

members.unshift({
  name: "한바다",
  ageText: "8",
  day: "일",
  isMember: true,
  hasCoupon: false,
});

console.table(members); // 확인용 출력

console.log(
  `=== 수강생 명단 ===
수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`,
);

let names = [];
let fees = [];

function forEachMember(members, action) {
  for (const m of members) {
    action(m);
  }
}

forEachMember(members, (m) => {
  names.push(m.name);
  fee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon);
  if (fee === null) {
    console.log(`${m.name}: 나이를 확인해 주세요.`);
    return;
  }
  console.log(`${m.name}: ${fee}원`);
  fees.push(fee);
});

let totalFees = 0;

for (const f of fees) {
  totalFees += f;
}

console.log(
  `계산완료 ${fees.length}명 · 합계 ${totalFees.toLocaleString("ko-KR")}원 · 평균 ${Math.round(totalFees / fees.length).toLocaleString("ko-KR")}원`,
);

console.log(
  `박건강 등록 여부 : ${names.includes("박건강")} / 최하늘 위치 : ${names.indexOf("최하늘")} / 강하늘 위치 : ${names.indexOf("강하늘")}`,
);

original = members.slice(1, 5);

console.log(
  `기존 수강생: ${original[0].name},${original[1].name},${original[2].name},${original[3].name}`,
);

// 7번 센터 정보를 객체로 관리하고 JSON으로 저장하기

const center = {
  name: "KANT 체육센터",
  phone: "02-123-4567",
  courses: ["수영기초", "아쿠아로빅"],
  memo: "임시 메모",
};

center.phone = "02-765-4321";

delete center.memo;

center.openTime = "06:00";

center.courses.push("필라테스");

center.monthlyTotal = totalFees;

const json = JSON.stringify(center);

const saved = JSON.parse(json);

console.log(typeof json, typeof saved);

console.log(`=== 센터 정보 JSON ===
${json}`);

console.log(
  `${saved.name} · 강좌 ${saved.courses.length}개 (최근 추가: ${saved.courses.at(-1)}) · 이번 달 수강료 ${saved.monthlyTotal.toLocaleString()}원`,
);
