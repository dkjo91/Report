// 공용 질문 데이터베이스 (청소년 60개 / 청년 60개: 카테고리별 15개) 및 Web Audio SFX 엔진
const QUESTIONS_YOUTH = [
  // 1. 밸런스 게임 (balance) - 15개
  { id: 1, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '평생 폭염 여름으로만 살기 vs 평생 한파 겨울로만 살기', tip: '둘 중 하나를 고르고 선택한 이유도 한마디 들려주세요!' },
  { id: 2, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '10년 전 과거로 돌아가기 vs 10년 후 미래 잠깐 보고 오기', tip: '과거로 가고 싶은지, 미래의 내 모습이 더 궁금한지 나눠봐요!' },
  { id: 3, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '한 달 동안 유튜브·인스타 금지 vs 한 달 동안 떡볶이·마라탕·치킨 금지', tip: '진짜 한 달 동안 참아야 한다면 어느 쪽이 더 힘들까요?' },
  { id: 4, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '내 속마음이 머리 위에 자막으로 뜨기 vs 남들의 속마음이 내 귀에 다 들리기', tip: '상상만 해도 아찔하죠? 둘 중 덜 힘든 쪽을 골라보세요!' },
  { id: 5, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '공부 안 해도 전교 1등 하는 두뇌 갖기 vs 처음 본 사람과도 5분 만에 친해지는 친화력 갖기', tip: '지금 나에게 더 탐나는 능력은 어느 쪽인가요?' },
  { id: 6, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '절친이랑 졸업할 때까지 매년 같은 반 되기 vs 매년 새로운 친구들만 있는 반 되기', tip: '익숙한 편안함 vs 새로운 설렘, 나의 선택은?' },
  { id: 7, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '주말 내내 집 밖으로 한 발짝도 안 나가기 vs 주말 내내 밖에서 친구들과 놀기', tip: '나는 집에서 쉬는 편(I)인지 밖에서 노는 편(E)인지 이유도 나눠봐요!' },
  { id: 8, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '평생 탄산음료 없이 치킨·피자 먹기 vs 평생 김치·단무지 없이 라면 먹기', tip: '절대 포기할 수 없는 단짝 메뉴 조합은 무엇인가요?' },
  { id: 9, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '홍해가 갈라지는 성경 속 기적 직관하기 vs 예수님과 단둘이 카페에서 1시간 대화하기', tip: '웅장한 기적 체험 vs 따뜻한 일대일 대화, 어떤 순간을 원하나요?' },
  { id: 10, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '무인도에 스마트폰(데이터 무제한) 하나만 들고 가기 vs 절친 한 명이랑 폰 없이 가기', tip: '인터넷과 절친 중 진짜 포기 못 하는 쪽은?' },
  { id: 11, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '하루 3시간만 자도 안 피곤한 몸 갖기 vs 아무리 먹어도 살 안 찌고 건강한 몸 갖기', tip: '시간 부자 vs 먹방 자유, 지금 내게 더 필요한 건?' },
  { id: 12, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '세상에서 모든 노래가 사라지기 vs 모든 영상(유튜브·영화·애니)이 사라지기', tip: '귀의 즐거움과 눈의 즐거움 중 하나만 지켜야 한다면!' },
  { id: 13, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '1년 동안 시험 없는 대신 방학도 없기 vs 시험은 보지만 방학이 2배로 길어지기', tip: '시험 없는 학교생활 vs 길고 달콤한 방학!' },
  { id: 14, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '투명인간 되는 능력(하루 10분) vs 순간이동 능력(하루 1번)', tip: '이 능력이 생긴다면 당장 내일 어디에 써보고 싶나요?' },
  { id: 15, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '로또 1등 당첨되고 친구 0명 되기 vs 평범하게 살면서 평생 찐친 3명 갖기', tip: '돈과 우정 사이, 나의 솔직한 선택과 이유는?' },

  // 2. 학교·일상 (school) - 15개
  { id: 16, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '요즘 학교나 학원 생활에서 제일 에너지가 많이 빠지는 순간은 언제인가요?', tip: '서로 공감하고 응원해 주는 시간이에요.' },
  { id: 17, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '최근 친구나 가족에게 들었던 말 중 가장 힘이 되었던 한마디는?', tip: '반대로 내가 해주고 싶은 말이 있다면?' },
  { id: 18, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '요즘 나도 모르게 친구들과 나를 비교하며 위축되었던 적이 있나요?', tip: '성적, 외모, 인간관계 등 편하게 나눠요.' },
  { id: 19, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '하루 중 스마트폰을 제일 많이 쓰는 시간대와 주로 하는 앱은 무엇인가요?', tip: '스크린타임 1위 앱을 공개해 볼까요?' },
  { id: 20, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '초등학생 때의 나에게 지금 딱 한마디 해줄 수 있다면?', tip: '응원, 위로, 웃긴 경고(?) 등 무엇이든 자유롭게 말해봐요!' },
  { id: 21, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '요즘 내가 은근히 관심 있거나 배워보고 싶은 취미·분야가 있나요?', tip: '운동, 악기, 그림, 코딩, 요리 등 무엇이든!' },
  { id: 22, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '친구들 사이에서 말(욕설, 뒷담화 등) 때문에 고민되거나 불편했던 적이 있나요?', tip: '그럴 때 나는 어떻게 반응하는 편인가요?' },
  { id: 23, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '미래에 어떤 어른(어떤 사람)이 되어 있으면 좋겠다는 상상을 해보나요?', tip: '직업이 아니어도 성품이나 모습으로 말해봐요.' },
  { id: 24, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '요즘 내 머릿속을 가장 많이 차지하고 있는 고민 1순위는 무엇인가요?', tip: '다 같이 들어주고 공감해 줄게요.' },
  { id: 25, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '요즘 나를 제일 기분 좋게 만드는 사소한 힐링 포인트는 무엇인가요?', tip: '하교길 노래 듣기, 간식 먹기, 산책 등 작은 것부터!' },
  { id: 26, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '지금까지 살면서 "이건 진짜 잘했다!" 싶었던 나만의 뿌듯한 순간은?', tip: '아무리 작은 성취라도 스스로 칭찬해 줘요!' },
  { id: 27, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '스트레스가 확 쌓였을 때 나만의 해소법이 있나요?', tip: '먹기, 잠자기, 운동, 음악 듣기, 수다 떨기 등!' },
  { id: 28, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '친구들과 있을 때 나는 주로 이야기를 듣는 편인가요, 말하는 편인가요?', tip: '우리 소그룹에서는 어떤 포지션인 것 같나요?' },
  { id: 29, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '요즘 부모님이나 가족에게 차마 말하지 못했던 속마음이나 바람이 있다면?', tip: '서로 공감하며 편하게 나눠볼 수 있어요.' },
  { id: 30, cat: 'school', catLabel: '🎒 학교·일상', color: 'emerald', q: '내일 당장 학교에 안 가고 하루 종일 자유시간이 생긴다면 뭘 하고 싶나요?', tip: '아침부터 밤까지 완벽한 하루 계획을 세워봐요!' },

  // 3. 신앙·고민 (faith) - 15개
  { id: 31, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '학교나 학원에서 내가 교회 다닌다는 사실을 밝히기 눈치 보였던 적이 있나요?', tip: '그때 어떤 기분이 들었는지 나눠봐요.' },
  { id: 32, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '하나님께 딱 한 가지 질문을 직접 할 수 있다면 무엇을 물어보고 싶나요?', tip: '솔직하고 엉뚱한 질문도 하나님은 다 들으세요!' },
  { id: 33, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '내가 직접 경험하거나 느끼는 \'나의 예수님\'은 어떤 분인가요?', tip: '단어나 한 문장으로 표현해 본다면?' },
  { id: 34, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '일주일 중 교회에 오는 날 외에 하나님이 문득 생각났던 순간이 있나요?', tip: '힘들 때, 밤에 잘 때, 시험 볼 때 등 언제든!' },
  { id: 35, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '성경 인물 중 한 명을 만나서 밥을 먹을 수 있다면 누구랑 먹고 싶나요?', tip: '다윗, 베드로, 다니엘, 에스더 등 이유도 함께!' },
  { id: 36, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '신앙생활을 하면서 제일 어렵거나 잘 이해가 안 되는 부분이 있다면?', tip: '기도 응답, 성경 읽기, 예배 집중 등 솔직하게!' },
  { id: 37, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '내가 가장 좋아하는 찬양이나, 들으면 마음이 편안해지는 찬양이 있나요?', tip: '제목만 말해도 좋고, 한 소절 흥얼거려도 좋아요!' },
  { id: 38, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '주일 아침, 솔직히 이불 속에서 갈등할 때가 있나요? 그럼에도 나오게 되는 이유는?', tip: '우리 모두 겪는 현실 고민을 나눠봐요.' },
  { id: 39, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '이번 주에 내가 작은 것 하나라도 실천해 보고 싶은 믿음의 행동이 있다면?', tip: '하루 1분 기도, 친구에게 친절 베풀기 등 작은 것부터!' },
  { id: 40, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '기도할 때 솔직히 제일 자주 하게 되는 나의 기도 내용은 무엇인가요?', tip: '시험, 친구 관계, 가족, 진로 등 솔직하게!' },
  { id: 41, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '성경 말씀 중에 기억에 남거나 마음이 따뜻해졌던 구절(또는 이야기)이 있나요?', tip: '정확한 장·절이 기억 안 나도 내용만 말해줘도 좋아요!' },
  { id: 42, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '내가 생각하는 "멋진 크리스천"은 어떤 모습인가요?', tip: '주변에서 본받고 싶은 사람이 있다면 함께 나눠요.' },
  { id: 43, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '마음이 힘들거나 외로울 때 하나님께 기대어 본 경험이 있나요?', tip: '그때 어떤 마음이 들었는지 편하게 나눠봐요.' },
  { id: 44, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '교회에 다니면서 가장 좋았던 추억이나 기억에 남는 수련회·행사가 있다면?', tip: '재밌었던 에피소드도 함께 들려주세요!' },
  { id: 45, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '만약 친구가 "너는 왜 교회 다녀?"라고 물어본다면 뭐라고 대답할 것 같나요?', tip: '거창하지 않아도 나만의 진솔한 한 문장으로 말해봐요.' },

  // 4. 감사·기도 (thanks) - 15개
  { id: 46, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '지난 한 주 동안 당연하게 누렸지만 하나님께 감사할 거리 3가지를 찾아본다면?', tip: '건강, 맛있는 밥, 가족, 친구 등 사소한 것부터!' },
  { id: 47, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '지금 함께 모인 멤버(친구·선생님) 중 한 명에게 고마운 점 말해주기!', tip: '눈을 마주치며 따뜻하게 고마운 마음을 전해볼까요?' },
  { id: 48, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '이번 달 안에 꼭 이루어지거나 해결되었으면 하는 나의 기도 제목은?', tip: '모임 마지막에 서로를 위해 꼭 기도해 줄게요.' },
  { id: 49, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '가족(부모님, 형제자매)을 위해 함께 기도해 주고 싶은 제목이 있나요?', tip: '건강, 화목, 진로 등 편하게 나눠주세요.' },
  { id: 50, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '올해가 가기 전에 내가 꼭 한번 도전해 보고 싶은 목표 한 가지는?', tip: '함께 응원하고 기도해 줄게요!' },
  { id: 51, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '최근에 기도가 응답되었거나 "이건 하나님이 도와주셨다" 느꼈던 일이 있나요?', tip: '작은 우연처럼 보였던 일도 나눠봐요.' },
  { id: 52, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '나를 가장 잘 이해해 주고 응원해 주는 고마운 사람은 누구인가요?', tip: '그 사람에게 고맙다고 표현해 본 적이 있나요?' },
  { id: 53, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '다음 주 학교생활을 시작할 때 하나님이 나에게 주셨으면 하는 마음은?', tip: '담대함, 평안함, 지혜, 부지런함 등 골라보세요!' },
  { id: 54, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '오늘 나눔을 하면서 가장 기억에 남거나 공감이 갔던 이야기는 무엇인가요?', tip: '오늘 모임을 마무리하며 소감을 나눠봐요.' },
  { id: 55, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '오늘 하루(또는 이번 주) 중에 "아, 이건 진짜 다행이다!" 싶었던 순간은?', tip: '사소한 일 속에서 감사를 찾아봐요.' },
  { id: 56, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '최근에 누군가에게 작은 친절을 베풀었거나 고마운 도움을 받았던 기억이 있나요?', tip: '따뜻했던 순간을 함께 나눠주세요!' },
  { id: 57, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '지금 내 옆에 앉은 친구를 위해 한 문장으로 축복의 말을 건네준다면?', tip: '이름을 불러주며 짧게 응원 한마디 전해봐요!' },
  { id: 58, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '올해 나에게 일어난 일 중 가장 감사하게 느껴지는 변화 한 가지는?', tip: '새로운 친구, 성격 변화, 믿음의 성장 등 무엇이든!' },
  { id: 59, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '우리 소그룹(중고등부)이 앞으로 어떤 모임이 되었으면 좋겠나요?', tip: '더 하고 싶은 활동이나 바라는 분위기도 말해봐요!' },
  { id: 60, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '오늘 밤 자기 전에 하나님께 딱 한 가지만 감사드린다면 무엇을 말하고 싶나요?', tip: '따뜻한 감사 한마디로 마음을 모아봐요.' }
];

const QUESTIONS_YOUNG_ADULT = [
  // 1. 밸런스 게임 (balance) - 15개
  { id: 1, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '연봉 2배 대신 주 6일 야근 필수 vs 연봉 그대로 주 4일 칼퇴 보장', tip: '지금 내 삶에서 더 절실한 건 경제적 여유인가요, 시간의 여유인가요?' },
  { id: 2, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '평생 아메리카노·카페인 금지 vs 평생 치킨·야식·배달음식 금지', tip: '직장·캠퍼스 생활에서 진짜 포기 못 하는 쪽을 골라보세요!' },
  { id: 3, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '출퇴근 왕복 10분이지만 월세 비싼 원룸 vs 출퇴근 왕복 2시간이지만 넓고 쾌적한 집', tip: '통근 시간과 주거 환경 중 내가 더 중요하게 여기는 기준은?' },
  { id: 4, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '일은 빡세지만 동료들이 천사 같은 팀 vs 일은 편하지만 눈치 봐야 하는 까다로운 상사', tip: '직장·학교 생활에서 나를 더 지치게 하는 건 일인가요, 사람인가요?' },
  { id: 5, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '10년 전 스무 살로 돌아가기 vs 10년 후 내 모습 하루만 미리 보고 오기', tip: '다시 선택해 보고 싶은 과거 vs 미리 확인하고 싶은 미래!' },
  { id: 6, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '계획 100% 알차게 도는 J형 여행 vs 발길 닿는 대로 쉬는 P형 호캉스 여행', tip: '휴가가 주어진다면 어떤 방식이 진짜 충전이 되나요?' },
  { id: 7, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '평생 스마트폰·SNS 없이 살기 vs 평생 혼자만의 시간 없이 늘 누군가와 함께 살기', tip: '디지털 단절과 혼자만의 시간 중 더 견디기 힘든 쪽은?' },
  { id: 8, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '로또 1등 당첨되고 평생 비밀 유지하기 vs 평범하게 살면서 평생 마음 맞는 찐친 3명 갖기', tip: '돈과 관계 사이, 나의 솔직한 선택과 이유는?' },
  { id: 9, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '홍해가 갈라지는 성경 속 기적 직관하기 vs 예수님과 단둘이 카페에서 1시간 대화하기', tip: '압도적인 기적 체험 vs 따뜻한 일대일 대화, 지금 더 원하는 순간은?' },
  { id: 10, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '하루 3시간만 자도 안 피곤한 체력 갖기 vs 아무리 먹어도 살 안 찌고 건강한 몸 갖기', tip: '시간 부자 vs 건강·먹방 자유, 지금 내게 더 필요한 능력은?' },
  { id: 11, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '말하지 않아도 내 마음을 다 알아주는 사람 vs 내가 어떤 말을 해도 편견 없이 들어주는 사람', tip: '인간관계에서 내가 더 큰 위로를 받는 순간은 언제인가요?' },
  { id: 12, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '평생 여름 나라에서 살기 vs 평생 겨울 나라에서 살기', tip: '계절 취향과 함께 가장 좋아하는 날씨도 나눠봐요!' },
  { id: 13, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '안정적이지만 설렘 없는 평생 직장 vs 불안정하지만 내가 진짜 하고 싶은 일 도전하기', tip: '안정과 도전 사이에서 나는 어느 쪽에 더 가까운 편인가요?' },
  { id: 14, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '주말 내내 집에서 완벽한 휴식 vs 주말 내내 좋아하는 사람들과 알찬 약속', tip: '평일에 소진된 에너지를 나는 어떤 방식으로 채우나요?' },
  { id: 15, cat: 'balance', catLabel: '⚖️ 밸런스 게임', color: 'amber', q: '과거의 흑역사 기억 1개 완벽 삭제 vs 앞으로 1년간 작은 행운 매일 1번 받기', tip: '지우고 싶은 기억보다 다가올 소소한 행복이 더 끌리나요?' },

  // 2. 직장·일상 (school key 유지) - 15개
  { id: 16, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '요즘 직장·캠퍼스·취준 생활에서 가장 에너지가 많이 소모되는 순간은 언제인가요?', tip: '서로의 일상을 들으며 공감하고 응원해 주는 시간이에요.' },
  { id: 17, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '최근 누군가에게 들었던 말 중 가장 큰 위로가 되었던 한마디는?', tip: '반대로 지금 옆 사람에게 건네주고 싶은 말이 있다면?' },
  { id: 18, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '또래 친구들의 SNS나 소식을 보며 나도 모르게 조급해지거나 비교했던 적이 있나요?', tip: '진로, 커리어, 연애, 경제력 등 솔직하게 나눠봐요.' },
  { id: 19, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '퇴근·하교 후 나를 가장 빠르게 회복시켜 주는 나만의 소확행 루틴은 무엇인가요?', tip: '운동, 산책, 카페, 유튜브, 맛있는 저녁 등 작은 힐링 포인트!' },
  { id: 20, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '갓 스무 살이 되었던 과거의 나에게 지금 딱 한마디 조언해 줄 수 있다면?', tip: '따뜻한 응원, 현실 조언, 웃긴 경고(?) 모두 환영해요!' },
  { id: 21, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '요즘 은근히 빠졌거나 올해 꼭 배워보고 싶은 취미·자기계발 분야가 있나요?', tip: '러닝, 악기, 요리, 외국어, 독서, 자격증 등 무엇이든!' },
  { id: 22, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '직장·모임 인간관계에서 적당한 거리 두기와 진심 사이, 고민했던 경험이 있나요?', tip: '나는 관계에서 에너지를 얻는 편인가요, 조심스러운 편인가요?' },
  { id: 23, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '5년 뒤 나는 어떤 모습의 어른으로 살아가고 있으면 좋겠다는 상상을 해보나요?', tip: '직업·연봉이 아니어도 성품이나 일상의 풍경으로 말해봐요.' },
  { id: 24, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '요즘 내 머릿속을 가장 많이 차지하고 있는 현실 고민 1순위는 무엇인가요?', tip: '다 같이 경청하고 마음을 모아 응원해 줄게요.' },
  { id: 25, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '최근 소비 중 "이건 진짜 돈 잘 썼다!" 싶었던 최고의 소비나 경험은?', tip: '물건, 여행, 맛집, 선물 등 만족도 100%였던 순간을 공유해요!' },
  { id: 26, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '지금까지 살아오며 "그래도 이건 잘 버텼다, 잘했다!" 스스로 칭찬해 주고 싶은 순간은?', tip: '크지 않아도 괜찮아요, 오늘의 나를 다독여 줘요!' },
  { id: 27, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '번아웃이나 스트레스가 확 밀려올 때 나만의 탈출·해소법이 있나요?', tip: '잠자기, 드라이브, 수다 떨기, 맛있는 거 먹기, 기도하기 등!' },
  { id: 28, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '사람들과 함께 있을 때 나는 주로 분위기를 이끄는 편인가요, 조용히 듣는 편인가요?', tip: '우리 청년부 소그룹에서는 어떤 포지션인 것 같나요?' },
  { id: 29, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '가족(부모님·형제자매)과 어른이 되면서 달라진 관계나, 차마 말 못 한 속마음이 있다면?', tip: '비슷한 고민을 가진 청년들과 편하게 나눠볼 수 있어요.' },
  { id: 30, cat: 'school', catLabel: '💼 직장·일상', color: 'emerald', q: '내일 당장 아무 걱정 없이 일주일 유급휴가가 주어진다면 뭘 하고 싶나요?', tip: '비행기 티켓부터 집콕 계획까지 완벽한 일주일을 그려봐요!' },

  // 3. 신앙·고민 (faith) - 15개
  { id: 31, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '직장이나 캠퍼스에서 크리스천이라는 사실을 밝히기 조심스러웠던 적이 있나요?', tip: '그때 어떤 마음이 들었고 어떻게 지나왔는지 나눠봐요.' },
  { id: 32, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '하나님께 딱 한 가지 질문을 직접 여쭤볼 수 있다면 무엇을 묻고 싶나요?', tip: '진로, 타이밍, 고난 등 솔직한 질문도 하나님은 다 들으세요!' },
  { id: 33, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '지금 내 인생의 계절에서 만나고 있는 \'나의 예수님\'은 어떤 분으로 다가오나요?', tip: '단어나 한 문장으로 지금의 신앙 고백을 표현해 본다면?' },
  { id: 34, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '바쁜 평일 일상 속에서 문득 하나님이 생각나거나 의지하게 되었던 순간이 있나요?', tip: '출퇴근길, 중요한 결정 앞, 지친 밤 등 언제든!' },
  { id: 35, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '성경 인물 중 한 명과 커피 한 잔 하며 고민 상담을 할 수 있다면 누구를 만나고 싶나요?', tip: '다윗, 요셉, 에스더, 베드로, 바울 등 이유도 함께!' },
  { id: 36, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '청년의 시기에 신앙생활을 이어가며 가장 어렵거나 갈등이 되는 부분은 무엇인가요?', tip: '현실과 믿음의 간극, 예배 집중, 묵상 습관 등 솔직하게!' },
  { id: 37, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '지칠 때 자주 듣거나 마음이 가장 편안해지는 나의 인생 찬양이 있나요?', tip: '제목과 함께 특히 와닿는 가사가 있다면 나눠주세요!' },
  { id: 38, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '피곤한 주일 아침, 솔직히 쉬고 싶었던 적 있나요? 그럼에도 예배 자리에 나오게 되는 이유는?', tip: '청년이라면 누구나 공감하는 현실 이야기를 나눠봐요.' },
  { id: 39, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '이번 주 일상 속에서 작게라도 실천해 보고 싶은 믿음의 습관이나 결단이 있다면?', tip: '출근길 말씀 1절 읽기, 감사 일기, 동료 축복하기 등 작은 것부터!' },
  { id: 40, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '요즘 기도할 때 가장 자주, 간절하게 올려드리는 나의 기도 제목은 무엇인가요?', tip: '진로, 직장, 관계, 결혼, 마음의 평안 등 솔직하게!' },
  { id: 41, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '내 삶의 중요한 순간마다 붙잡고 살아가는 성경 말씀이나 위로받았던 구절이 있나요?', tip: '정확한 장·절이 기억 안 나도 내용과 의미만 나눠줘도 좋아요!' },
  { id: 42, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '내가 닮아가고 싶은 "일상 속 멋진 크리스천"은 어떤 모습인가요?', tip: '주변에서 본받고 싶은 선배나 신앙의 모델이 있다면 함께 나눠요.' },
  { id: 43, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '막막하고 외로웠던 시기에 하나님께 기대어 버텨냈던 경험이 있나요?', tip: '그 시간을 지나며 깨달은 점이 있다면 편하게 나눠봐요.' },
  { id: 44, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '청년부(또는 교회) 공동체에서 가장 따뜻했던 기억이나 은혜받았던 수련회·순간은?', tip: '함께 웃고 울었던 소중한 에피소드를 들려주세요!' },
  { id: 45, cat: 'faith', catLabel: '🙏 신앙·고민', color: 'indigo', q: '만약 직장 동료나 친구가 "너는 왜 바쁜데도 교회에 다녀?"라고 묻는다면 뭐라고 답할까요?', tip: '거창한 설교가 아니라 나만의 진솔한 한 문장으로 말해봐요.' },

  // 4. 감사·기도 (thanks) - 15개
  { id: 46, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '지난 한 주 동안 당연하게 지나쳤지만 하나님께 감사할 거리 3가지를 찾아본다면?', tip: '건강, 일할 수 있는 자리, 따뜻한 식사, 좋은 사람들 등 사소한 것부터!' },
  { id: 47, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '지금 함께 모인 청년부 멤버 중 한 명에게 고마웠던 점이나 칭찬 한마디 전해주기!', tip: '눈을 마주치며 따뜻하게 고마운 마음을 전해볼까요?' },
  { id: 48, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '이번 달 안에 꼭 열매 맺거나 해결되었으면 하는 나의 구체적인 기도 제목은?', tip: '모임 마지막에 서로의 이름을 부르며 꼭 기도해 줄게요.' },
  { id: 49, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '사랑하는 가족이나 가까운 지인을 위해 함께 중보기도 해주고 싶은 제목이 있나요?', tip: '건강, 신앙, 화목, 진로 등 편하게 나눠주세요.' },
  { id: 50, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '올해가 가기 전에 믿음으로 꼭 한 번 도전해 보고 싶은 목표 한 가지는?', tip: '함께 응원하고 기도하며 첫걸음을 내디뎌 봐요!' },
  { id: 51, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '돌아보니 "그때 하나님이 인도하셨구나" 깨닫게 되었던 기도 응답이나 감사한 사건이 있나요?', tip: '지나고 나서야 보였던 은혜의 흔적을 나눠봐요.' },
  { id: 52, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '요즘 내 곁에서 가장 큰 힘이 되어주고 응원해 주는 고마운 사람은 누구인가요?', tip: '오늘 모임 끝나고 짧은 안부나 감사 메시지를 보내보는 건 어떨까요?' },
  { id: 53, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '다가오는 한 주를 시작할 때 하나님이 내 마음에 가장 채워주셨으면 하는 것은?', tip: '담대함, 평안, 지혜, 체력, 사랑 등 지금 필요한 마음을 골라보세요!' },
  { id: 54, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '오늘 나눔을 하면서 가장 마음에 남았거나 깊이 공감이 갔던 이야기는 무엇인가요?', tip: '서로의 삶을 통해 받은 도전과 위로를 나눠봐요.' },
  { id: 55, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '이번 주 중에 "아, 이건 진짜 다행이고 감사하다!" 싶었던 소소한 순간은?', tip: '바쁜 일상 속에 숨어 있던 작은 감사를 찾아봐요.' },
  { id: 56, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '최근 누군가에게 작은 친절을 베풀었거나 예상치 못한 따뜻한 도움을 받았던 기억이 있나요?', tip: '마음이 훈훈해졌던 순간을 함께 나눠주세요!' },
  { id: 57, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '지금 내 옆에 앉은 지체를 위해 한 문장으로 축복의 말을 건네준다면?', tip: '이름을 불러주며 진심을 담아 응원 한마디 전해봐요!' },
  { id: 58, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '올 한 해 나에게 일어난 일 중 가장 감사하게 느껴지는 성장이나 변화 한 가지는?', tip: '새로운 만남, 마음의 여유, 신앙의 깊어짐 등 무엇이든!' },
  { id: 59, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '우리 청년부 소그룹이 앞으로 어떤 분위기와 모임이 되었으면 좋겠나요?', tip: '함께 해보고 싶은 교제 활동이나 바라는 공동체 모습을 말해봐요!' },
  { id: 60, cat: 'thanks', catLabel: '💛 감사·기도', color: 'rose', q: '오늘 밤 잠들기 전에 하나님께 딱 한 가지만 감사드린다면 무엇을 고백하고 싶나요?', tip: '따뜻한 감사 한마디로 오늘의 마음을 모아봐요.' }
];

function createSfxPlayer(buildSounds) {
  const STORAGE_KEY = 'sharing_sfx_muted';
  let ctx = null;
  let muted = false;
  try {
    muted = localStorage.getItem(STORAGE_KEY) === '1';
  } catch (_) {}

  function ensureCtx() {
    if (muted) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    } catch (_) {
      return null;
    }
  }

  function tone(freq, dur = 0.12, type = 'sine', vol = 0.14, delay = 0, freqEnd = null) {
    const c = ensureCtx();
    if (!c) return;
    try {
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  return Object.assign({
    isMuted: () => muted,
    toggle() {
      muted = !muted;
      try { localStorage.setItem(STORAGE_KEY, muted ? '1' : '0'); } catch (_) {}
      if (!muted) tone(660, 0.1, 'sine', 0.12, 0, 880);
      return muted;
    }
  }, buildSounds(tone));
}
