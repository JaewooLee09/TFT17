// ======================================
// TFT Season 17 - Space Gods
// Complete Game Data
// ======================================

// CDN Base URLs
const CDN = {
    // Riot Data Dragon for champion squares (works reliably)
    ddragon: (name) => `https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/${name}.png`,
    
    // Synergy icons - use themed emojis as visual identifiers
    traitIcon: (emoji) => emoji,
    
    // Item icons - use themed emojis  
    itemIcon: (emoji) => emoji,
    
    // Augment icons - use themed emojis
    augmentIcon: (emoji) => emoji,
    
    // God icons - use champion splash from ddragon
    godIcon: (name) => `https://ddragon.leagueoflegends.com/cdn/img/champion/loading/${name}_0.jpg`,
};

const TFT_DATA = {

    // =====================================
    // CHAMPIONS - 모든 챔피언 데이터
    // =====================================
    champions: [
        // --- 1 Cost ---
        { name: "Aatrox", nameKr: "아트록스", cost: 1, traits: ["N.O.V.A.", "Bastion"], icon: CDN.ddragon("Aatrox"), ability: "다크 플라이트", abilityDesc: "목표 지점으로 돌진하여 범위 내 적에게 물리 피해를 입히고 자신의 체력을 회복합니다.", stats: { hp: 700, atk: 55, armor: 40, mr: 40, atkSpd: 0.65, range: 1, mana: "0/60" } },
        { name: "Briar", nameKr: "브라이어", cost: 1, traits: ["Anima", "Challenger"], icon: CDN.ddragon("Briar"), ability: "피의 광란", abilityDesc: "가장 가까운 적에게 돌진하여 물리 피해를 입히고, 적중한 적의 체력을 일부 흡수합니다.", stats: { hp: 650, atk: 60, armor: 30, mr: 30, atkSpd: 0.7, range: 1, mana: "0/50" } },
        { name: "Caitlyn", nameKr: "케이틀린", cost: 1, traits: ["N.O.V.A.", "Sniper"], icon: CDN.ddragon("Caitlyn"), ability: "에이스 인 더 홀", abilityDesc: "가장 먼 적에게 강력한 저격탄을 발사하여 마법 피해를 입힙니다.", stats: { hp: 500, atk: 50, armor: 20, mr: 20, atkSpd: 0.7, range: 4, mana: "0/80" } },
        { name: "Cho'Gath", nameKr: "초가스", cost: 1, traits: ["Dark Star", "Brawler"], icon: CDN.ddragon("Chogath"), ability: "포식", abilityDesc: "주변 적들에게 마법 피해를 입히고 최대 체력이 증가합니다.", stats: { hp: 800, atk: 45, armor: 40, mr: 40, atkSpd: 0.55, range: 1, mana: "0/70" } },
        { name: "Ezreal", nameKr: "이즈리얼", cost: 1, traits: ["Timebreaker", "Sniper"], icon: CDN.ddragon("Ezreal"), ability: "신비한 화살", abilityDesc: "현재 대상에게 마법 피해를 주는 에너지 볼트를 발사합니다.", stats: { hp: 500, atk: 55, armor: 20, mr: 20, atkSpd: 0.7, range: 4, mana: "0/60" } },
        { name: "Leona", nameKr: "레오나", cost: 1, traits: ["Stargazer", "Vanguard"], icon: CDN.ddragon("Leona"), ability: "일식", abilityDesc: "방어 태세를 취하여 받는 피해를 감소시킵니다.", stats: { hp: 750, atk: 45, armor: 50, mr: 50, atkSpd: 0.55, range: 1, mana: "0/70" } },
        { name: "Lissandra", nameKr: "리산드라", cost: 1, traits: ["Dark Star", "Conduit"], icon: CDN.ddragon("Lissandra"), ability: "빙결의 고리", abilityDesc: "주변 적들에게 마법 피해를 입히고 잠시 행동 불능 상태로 만듭니다.", stats: { hp: 600, atk: 40, armor: 25, mr: 25, atkSpd: 0.65, range: 3, mana: "0/50" } },
        { name: "Nasus", nameKr: "나서스", cost: 1, traits: ["Space Groove", "Shepherd"], icon: CDN.ddragon("Nasus"), ability: "사이펀 타격", abilityDesc: "다음 공격에 추가 마법 피해를 입히고 최대 체력 비례 피해를 줍니다.", stats: { hp: 750, atk: 50, armor: 40, mr: 40, atkSpd: 0.6, range: 1, mana: "0/60" } },
        { name: "Poppy", nameKr: "뽀삐", cost: 1, traits: ["Meeple", "Bastion"], icon: CDN.ddragon("Poppy"), ability: "영웅의 망치", abilityDesc: "가장 가까운 적을 밀쳐내고 마법 피해를 입힙니다.", stats: { hp: 700, atk: 50, armor: 45, mr: 45, atkSpd: 0.55, range: 1, mana: "0/60" } },
        { name: "Rek'Sai", nameKr: "렉사이", cost: 1, traits: ["Primordian", "Brawler"], icon: CDN.ddragon("RekSai"), ability: "격노의 이빨", abilityDesc: "주변 적을 물어 물리 피해를 입히고 체력을 회복합니다.", stats: { hp: 750, atk: 60, armor: 35, mr: 35, atkSpd: 0.6, range: 1, mana: "0/40" } },
        { name: "Talon", nameKr: "탈론", cost: 1, traits: ["Psionic", "Rogue"], icon: CDN.ddragon("Talon"), ability: "날의 자비", abilityDesc: "적에게 단검을 던져 물리 피해를 입히고 순간이동합니다.", stats: { hp: 550, atk: 60, armor: 25, mr: 25, atkSpd: 0.7, range: 1, mana: "0/50" } },
        { name: "Teemo", nameKr: "티모", cost: 1, traits: ["Space Groove", "Rogue"], icon: CDN.ddragon("Teemo"), ability: "독 다트", abilityDesc: "현재 대상에게 독을 발사하여 지속 마법 피해를 입힙니다.", stats: { hp: 500, atk: 45, armor: 20, mr: 20, atkSpd: 0.7, range: 3, mana: "0/50" } },
        { name: "Twisted Fate", nameKr: "트위스티드 페이트", cost: 1, traits: ["Arbiter", "Conduit"], icon: CDN.ddragon("TwistedFate"), ability: "운명의 카드", abilityDesc: "3장의 카드를 던져 주변 적들에게 마법 피해를 입힙니다.", stats: { hp: 550, atk: 40, armor: 20, mr: 20, atkSpd: 0.7, range: 3, mana: "0/60" } },
        { name: "Veigar", nameKr: "베이가", cost: 1, traits: ["Meeple", "Conduit"], icon: CDN.ddragon("Veigar"), ability: "암흑 물질", abilityDesc: "적에게 암흑 에너지를 투하하여 마법 피해를 입힙니다. 적 처치 시 능력치가 영구 증가합니다.", stats: { hp: 500, atk: 35, armor: 20, mr: 20, atkSpd: 0.65, range: 4, mana: "0/70" } },

        // --- 2 Cost ---
        { name: "Akali", nameKr: "아칼리", cost: 2, traits: ["N.O.V.A.", "Rogue"], icon: CDN.ddragon("Akali"), ability: "암살자의 표식", abilityDesc: "대상에게 순간이동하여 마법 피해를 입히고 짧은 시간 은신합니다.", stats: { hp: 650, atk: 55, armor: 25, mr: 25, atkSpd: 0.75, range: 1, mana: "20/60" } },
        { name: "Bel'Veth", nameKr: "벨베스", cost: 2, traits: ["Primordian", "Challenger"], icon: CDN.ddragon("Belveth"), ability: "무한의 포식", abilityDesc: "대상에게 연속 공격을 가하며, 적을 처치할 때마다 공격 속도가 증가합니다.", stats: { hp: 700, atk: 55, armor: 30, mr: 30, atkSpd: 0.8, range: 1, mana: "0/30" } },
        { name: "Gnar", nameKr: "나르", cost: 2, traits: ["Anima", "Bastion"], icon: CDN.ddragon("Gnar"), ability: "메가 나르!", abilityDesc: "변신하여 주변 적들을 밀쳐내고 마법 피해를 입히며 기절시킵니다.", stats: { hp: 700, atk: 50, armor: 35, mr: 35, atkSpd: 0.65, range: 2, mana: "0/70" } },
        { name: "Gragas", nameKr: "그라가스", cost: 2, traits: ["Space Groove", "Brawler"], icon: CDN.ddragon("Gragas"), ability: "폭발 술통", abilityDesc: "술통을 던져 범위 내 적에게 마법 피해를 입히고 밀쳐냅니다.", stats: { hp: 800, atk: 50, armor: 40, mr: 40, atkSpd: 0.55, range: 1, mana: "0/60" } },
        { name: "Gwen", nameKr: "그웬", cost: 2, traits: ["Space Groove", "Challenger"], icon: CDN.ddragon("Gwen"), ability: "할리갈리 자르기", abilityDesc: "안개를 생성하여 범위 밖 적의 공격을 회피하고, 가위질로 마법 피해를 입힙니다.", stats: { hp: 650, atk: 55, armor: 25, mr: 25, atkSpd: 0.75, range: 1, mana: "0/60" } },
        { name: "Jax", nameKr: "잭스", cost: 2, traits: ["Mecha", "Bastion"], icon: CDN.ddragon("Jax"), ability: "역습", abilityDesc: "짧은 시간 모든 공격을 회피한 후 주변 적에게 마법 피해를 입히고 기절시킵니다.", stats: { hp: 750, atk: 55, armor: 40, mr: 40, atkSpd: 0.65, range: 1, mana: "0/60" } },
        { name: "Jinx", nameKr: "징크스", cost: 2, traits: ["Anima", "Marauder"], icon: CDN.ddragon("Jinx"), ability: "슈퍼 메가 데스 로켓!", abilityDesc: "적에게 로켓을 발사하여 착탄 지점 주변에 물리 피해를 입힙니다.", stats: { hp: 550, atk: 60, armor: 20, mr: 20, atkSpd: 0.75, range: 4, mana: "0/70" } },
        { name: "Meepsie", nameKr: "밉시", cost: 2, traits: ["Meeple", "Fateweaver"], icon: CDN.ddragon("Bard"), ability: "밉의 행진", abilityDesc: "밉들을 소환하여 적에게 돌진시키고 마법 피해를 입힙니다.", stats: { hp: 600, atk: 40, armor: 25, mr: 25, atkSpd: 0.65, range: 3, mana: "0/50" } },
        { name: "Milio", nameKr: "밀리오", cost: 2, traits: ["Timebreaker", "Conduit"], icon: CDN.ddragon("Milio"), ability: "따뜻한 포옹", abilityDesc: "인접 아군에게 보호막을 부여하고 공격 범위를 증가시킵니다.", stats: { hp: 600, atk: 40, armor: 25, mr: 25, atkSpd: 0.65, range: 3, mana: "0/60" } },
        { name: "Mordekaiser", nameKr: "모데카이저", cost: 2, traits: ["Dark Star", "Marauder"], icon: CDN.ddragon("Mordekaiser"), ability: "지옥의 철퇴", abilityDesc: "주변 적에게 마법 피해를 입히고, 처치한 적의 체력을 흡수합니다.", stats: { hp: 800, atk: 55, armor: 40, mr: 40, atkSpd: 0.55, range: 1, mana: "0/60" } },
        { name: "Pantheon", nameKr: "판테온", cost: 2, traits: ["Timebreaker", "Vanguard"], icon: CDN.ddragon("Pantheon"), ability: "그랜드 스카이폴", abilityDesc: "하늘에서 낙하하여 범위 내 적에게 물리 피해를 입힙니다.", stats: { hp: 750, atk: 55, armor: 40, mr: 40, atkSpd: 0.6, range: 1, mana: "0/70" } },
        { name: "Pyke", nameKr: "파이크", cost: 2, traits: ["Stargazer", "Rogue"], icon: CDN.ddragon("Pyke"), ability: "유령 해일", abilityDesc: "대상을 향해 돌진하고 경로의 적들에게 물리 피해와 기절을 부여합니다.", stats: { hp: 600, atk: 60, armor: 25, mr: 25, atkSpd: 0.7, range: 1, mana: "0/65" } },
        { name: "Zoe", nameKr: "조이", cost: 2, traits: ["Dark Star", "Arbiter"], icon: CDN.ddragon("Zoe"), ability: "졸린 거품", abilityDesc: "적에게 수면 거품을 발사하여 마법 피해를 입히고 수면 상태로 만듭니다.", stats: { hp: 550, atk: 40, armor: 20, mr: 25, atkSpd: 0.65, range: 4, mana: "20/70" } },

        // --- 3 Cost ---
        { name: "Aurora", nameKr: "오로라", cost: 3, traits: ["Anima", "Conduit"], icon: CDN.ddragon("Aurora"), ability: "극지의 파동", abilityDesc: "적에게 극지의 에너지를 발사하여 마법 피해를 입히고 이동 속도를 감소시킵니다.", stats: { hp: 700, atk: 45, armor: 30, mr: 35, atkSpd: 0.7, range: 3, mana: "30/80" } },
        { name: "Diana", nameKr: "다이애나", cost: 3, traits: ["Stargazer", "Challenger"], icon: CDN.ddragon("Diana"), ability: "달빛 추락", abilityDesc: "여러 적에게 구체를 날린 후 폭발시켜 마법 피해를 입히고 보호막을 얻습니다.", stats: { hp: 750, atk: 55, armor: 35, mr: 35, atkSpd: 0.7, range: 1, mana: "0/60" } },
        { name: "Fizz", nameKr: "피즈", cost: 3, traits: ["Meeple", "Rogue"], icon: CDN.ddragon("Fizz"), ability: "바다의 이빨", abilityDesc: "대상 위치에 상어를 소환하여 범위 피해를 입히고 적을 밀쳐냅니다.", stats: { hp: 650, atk: 50, armor: 30, mr: 30, atkSpd: 0.7, range: 1, mana: "0/70" } },
        { name: "Illaoi", nameKr: "일라오이", cost: 3, traits: ["Anima", "Brawler"], icon: CDN.ddragon("Illaoi"), ability: "혹독한 시련", abilityDesc: "적에 촉수를 내리쳐 마법 피해를 입히고, 적중한 적으로부터 체력을 흡수합니다.", stats: { hp: 900, atk: 55, armor: 40, mr: 40, atkSpd: 0.55, range: 1, mana: "0/60" } },
        { name: "Kai'Sa", nameKr: "카이사", cost: 3, traits: ["Dark Star", "Challenger"], icon: CDN.ddragon("Kaisa"), ability: "이카시아의 폭우", abilityDesc: "여러 개의 미사일을 발사하여 주변 적들에게 마법 피해를 입힙니다.", stats: { hp: 650, atk: 55, armor: 25, mr: 25, atkSpd: 0.8, range: 3, mana: "0/60" } },
        { name: "Lulu", nameKr: "룰루", cost: 3, traits: ["Meeple", "Shepherd"], icon: CDN.ddragon("Lulu"), ability: "거대화!", abilityDesc: "아군을 거대화시켜 체력을 증가시키고 주변 적을 밀쳐냅니다.", stats: { hp: 600, atk: 40, armor: 25, mr: 30, atkSpd: 0.65, range: 3, mana: "0/70" } },
        { name: "Maokai", nameKr: "마오카이", cost: 3, traits: ["N.O.V.A.", "Vanguard"], icon: CDN.ddragon("Maokai"), ability: "자연의 움켜쥠", abilityDesc: "뿌리를 뻗어 범위 내 적에게 마법 피해를 입히고 속박합니다.", stats: { hp: 900, atk: 50, armor: 45, mr: 45, atkSpd: 0.55, range: 1, mana: "0/70" } },
        { name: "Miss Fortune", nameKr: "미스 포츈", cost: 3, traits: ["Psionic", "Sniper"], icon: CDN.ddragon("MissFortune"), ability: "총알 세례", abilityDesc: "부채꼴 범위로 총알을 발사하여 범위 내 적에게 물리 피해를 입힙니다.", stats: { hp: 550, atk: 60, armor: 20, mr: 20, atkSpd: 0.75, range: 4, mana: "0/80" } },
        { name: "Rhaast", nameKr: "라아스트", cost: 3, traits: ["Dark Star", "Marauder"], icon: CDN.ddragon("Kayn"), ability: "그림자 학살자", abilityDesc: "적을 관통하며 대쉬하여 물리 피해를 입히고 체력을 흡수합니다.", stats: { hp: 800, atk: 60, armor: 35, mr: 30, atkSpd: 0.65, range: 1, mana: "0/60" } },
        { name: "Samira", nameKr: "사미라", cost: 3, traits: ["Space Groove", "Marauder"], icon: CDN.ddragon("Samira"), ability: "지옥불 폭풍", abilityDesc: "주변을 회전하며 물리 피해를 입힙니다. 처치 시 스타일 등급이 올라가 피해가 증가합니다.", stats: { hp: 700, atk: 60, armor: 30, mr: 25, atkSpd: 0.75, range: 2, mana: "0/50" } },
        { name: "Urgot", nameKr: "우르곳", cost: 3, traits: ["Mecha", "Brawler"], icon: CDN.ddragon("Urgot"), ability: "공포의 지진파", abilityDesc: "자신의 다리로 지면을 강타하여 범위 내 적에게 물리 피해를 입힙니다.", stats: { hp: 900, atk: 55, armor: 40, mr: 35, atkSpd: 0.6, range: 2, mana: "0/70" } },
        { name: "Viktor", nameKr: "빅토르", cost: 3, traits: ["Psionic", "Replicator"], icon: CDN.ddragon("Viktor"), ability: "데스 레이", abilityDesc: "레이저를 발사하여 경로의 적들에게 마법 피해를 입힙니다.", stats: { hp: 600, atk: 40, armor: 25, mr: 30, atkSpd: 0.65, range: 4, mana: "0/80" } },

        // --- 4 Cost ---
        { name: "Aurelion Sol", nameKr: "아우렐리온 솔", cost: 4, traits: ["Mecha", "Replicator"], icon: CDN.ddragon("AurelionSol"), ability: "우주의 숨결", abilityDesc: "별의 불꽃을 발사하여 적에게 마법 피해를 입히고, 지속적으로 범위 피해를 줍니다.", stats: { hp: 750, atk: 40, armor: 30, mr: 40, atkSpd: 0.7, range: 4, mana: "0/100" } },
        { name: "Corki", nameKr: "코르키", cost: 4, traits: ["Anima", "Sniper"], icon: CDN.ddragon("Corki"), ability: "미사일 폭격", abilityDesc: "여러 개의 미사일을 발사하여 적에게 마법 피해를 입힙니다.", stats: { hp: 600, atk: 65, armor: 25, mr: 25, atkSpd: 0.75, range: 4, mana: "0/80" } },
        { name: "Karma", nameKr: "카르마", cost: 4, traits: ["Dark Star", "Conduit"], icon: CDN.ddragon("Karma"), ability: "영감의 만트라", abilityDesc: "아군에게 보호막과 이동 속도를 부여하고, 적에게 마법 피해를 입힙니다.", stats: { hp: 650, atk: 40, armor: 25, mr: 35, atkSpd: 0.7, range: 4, mana: "20/80" } },
        { name: "Kindred", nameKr: "킨드레드", cost: 4, traits: ["N.O.V.A.", "Fateweaver"], icon: CDN.ddragon("Kindred"), ability: "양의 숨결", abilityDesc: "영역을 생성하여 범위 내 아군이 사망하지 않게 보호하고 적에게 마법 피해를 줍니다.", stats: { hp: 700, atk: 55, armor: 25, mr: 30, atkSpd: 0.75, range: 4, mana: "0/90" } },
        { name: "LeBlanc", nameKr: "르블랑", cost: 4, traits: ["Arbiter", "Rogue"], icon: CDN.ddragon("Leblanc"), ability: "거울 환상", abilityDesc: "분신을 만들고 적에게 마법 피해를 입히며, 분신이 적을 혼란시킵니다.", stats: { hp: 650, atk: 45, armor: 25, mr: 30, atkSpd: 0.7, range: 3, mana: "20/70" } },
        { name: "Master Yi", nameKr: "마스터 이", cost: 4, traits: ["Timebreaker", "Challenger"], icon: CDN.ddragon("MasterYi"), ability: "알파 스트라이크", abilityDesc: "여러 적에게 순간이동하며 물리 피해를 입히고, 대상 불가 상태가 됩니다.", stats: { hp: 800, atk: 65, armor: 30, mr: 30, atkSpd: 0.85, range: 1, mana: "0/50" } },
        { name: "Nami", nameKr: "나미", cost: 4, traits: ["Space Groove", "Conduit"], icon: CDN.ddragon("Nami"), ability: "해일", abilityDesc: "거대한 파도를 발사하여 경로의 적에게 마법 피해와 기절을 부여합니다.", stats: { hp: 650, atk: 40, armor: 25, mr: 35, atkSpd: 0.65, range: 4, mana: "30/90" } },
        { name: "Nunu", nameKr: "누누", cost: 4, traits: ["Meeple", "Brawler"], icon: CDN.ddragon("Nunu"), ability: "가장 큰 눈덩이!", abilityDesc: "거대한 눈덩이를 굴려 경로의 적에게 마법 피해를 입히고 기절시킵니다.", stats: { hp: 1000, atk: 55, armor: 45, mr: 45, atkSpd: 0.55, range: 1, mana: "0/80" } },
        { name: "Rammus", nameKr: "람머스", cost: 4, traits: ["Stargazer", "Vanguard"], icon: CDN.ddragon("Rammus"), ability: "파워볼", abilityDesc: "구체로 변신하여 적진으로 돌진하고 범위 내 적에게 마법 피해와 도발을 부여합니다.", stats: { hp: 950, atk: 50, armor: 50, mr: 50, atkSpd: 0.5, range: 1, mana: "0/70" } },
        { name: "Riven", nameKr: "리븐", cost: 4, traits: ["Timebreaker", "Marauder"], icon: CDN.ddragon("Riven"), ability: "부서진 날개", abilityDesc: "전방으로 3번 공격하여 물리 피해를 입히고, 마지막 일격은 범위 피해를 줍니다.", stats: { hp: 850, atk: 65, armor: 40, mr: 35, atkSpd: 0.7, range: 1, mana: "0/60" } },
        { name: "Tahm Kench", nameKr: "탐 켄치", cost: 4, traits: ["Primordian", "Shepherd"], icon: CDN.ddragon("TahmKench"), ability: "삼키기", abilityDesc: "적 하나를 삼켜 일정 시간 후 뱉어내며 마법 피해를 입힙니다.", stats: { hp: 1000, atk: 50, armor: 45, mr: 45, atkSpd: 0.5, range: 1, mana: "0/70" } },
        { name: "Xayah", nameKr: "자야", cost: 4, traits: ["Psionic", "Challenger"], icon: CDN.ddragon("Xayah"), ability: "깃털 폭풍", abilityDesc: "깃털을 사방에 퍼뜨린 후 회수하여 경로의 적에게 물리 피해를 입힙니다.", stats: { hp: 700, atk: 65, armor: 25, mr: 25, atkSpd: 0.8, range: 3, mana: "0/60" } },

        // --- 5 Cost ---
        { name: "Bard", nameKr: "바드", cost: 5, traits: ["Stargazer", "Shepherd"], icon: CDN.ddragon("Bard"), ability: "우주의 포탈", abilityDesc: "우주의 포탈을 열어 모든 적을 일시적으로 기절시키고, 아군의 체력을 회복합니다.", stats: { hp: 800, atk: 45, armor: 30, mr: 40, atkSpd: 0.65, range: 3, mana: "30/100" } },
        { name: "Blitzcrank", nameKr: "블리츠크랭크", cost: 5, traits: ["Space Groove", "Vanguard"], icon: CDN.ddragon("Blitzcrank"), ability: "로켓 그랩", abilityDesc: "가장 먼 적을 잡아당기고 엄청난 마법 피해를 입히며 기절시킵니다.", stats: { hp: 1100, atk: 55, armor: 50, mr: 50, atkSpd: 0.5, range: 1, mana: "0/80" } },
        { name: "Fiora", nameKr: "피오라", cost: 5, traits: ["Anima", "Challenger"], icon: CDN.ddragon("Fiora"), ability: "대 결투", abilityDesc: "적의 약점을 공격하여 물리 피해를 입히고, 모든 약점 공격 시 초월적인 피해와 전체 회복을 합니다.", stats: { hp: 900, atk: 70, armor: 35, mr: 35, atkSpd: 0.85, range: 1, mana: "0/40" } },
        { name: "Graves", nameKr: "그레이브즈", cost: 5, traits: ["Mecha", "Marauder"], icon: CDN.ddragon("Graves"), ability: "연막탄 난사", abilityDesc: "산탄총을 난사하여 전방 적에게 물리 피해를 입히고 밀어냅니다. 재장전 시 공격 속도가 증가합니다.", stats: { hp: 900, atk: 75, armor: 40, mr: 35, atkSpd: 0.75, range: 2, mana: "0/60" } },
        { name: "Jhin", nameKr: "진", cost: 5, traits: ["Dark Star", "Sniper"], icon: CDN.ddragon("Jhin"), ability: "커튼 콜", abilityDesc: "4발의 정밀 사격을 발사합니다. 4번째 사격은 치명적 피해를 입히며 남은 체력이 가장 적은 적을 처형합니다.", stats: { hp: 700, atk: 80, armor: 20, mr: 20, atkSpd: 0.85, range: 4, mana: "0/90" } },
        { name: "Morgana", nameKr: "모르가나", cost: 5, traits: ["Primordian", "Fateweaver"], icon: CDN.ddragon("Morgana"), ability: "영혼 속박", abilityDesc: "적들을 속박하여 마법 피해를 입히고, 속박 시간이 끝나면 추가 마법 피해를 입힙니다.", stats: { hp: 800, atk: 40, armor: 30, mr: 40, atkSpd: 0.65, range: 3, mana: "20/90" } },
        { name: "Shen", nameKr: "쉔", cost: 5, traits: ["Meeple", "Bastion"], icon: CDN.ddragon("Shen"), ability: "영체 가르기", abilityDesc: "아군 하나에게 보호막을 부여하고 자신의 공격을 강화합니다. 모든 적의 공격을 회피합니다.", stats: { hp: 1000, atk: 60, armor: 50, mr: 50, atkSpd: 0.6, range: 1, mana: "0/70" } },
        { name: "Sona", nameKr: "소나", cost: 5, traits: ["Space Groove", "Replicator"], icon: CDN.ddragon("Sona"), ability: "크레셴도", abilityDesc: "음파를 발사하여 적에게 마법 피해와 기절을 부여하고, 아군에게 치유와 공격 속도를 제공합니다.", stats: { hp: 750, atk: 40, armor: 25, mr: 35, atkSpd: 0.65, range: 4, mana: "30/100" } },
        { name: "Vex", nameKr: "벡스", cost: 5, traits: ["Dark Star", "Conduit"], icon: CDN.ddragon("Vex"), ability: "어둠의 공포", abilityDesc: "그림자를 보내 적에게 마법 피해를 입히고 공포 상태로 만듭니다. 공포 상태의 적은 도주합니다.", stats: { hp: 800, atk: 45, armor: 30, mr: 40, atkSpd: 0.65, range: 3, mana: "20/80" } },
        { name: "Zed", nameKr: "제드", cost: 5, traits: ["Psionic", "Rogue"], icon: CDN.ddragon("Zed"), ability: "무한 분열", abilityDesc: "그림자 분신을 생성합니다. 분신은 제드의 아이템과 능력치를 복사하며, 무한히 분열할 수 있습니다.", stats: { hp: 800, atk: 70, armor: 30, mr: 30, atkSpd: 0.8, range: 1, mana: "0/50" } },
    ],

    // =====================================
    // SYNERGIES - 모든 시너지 데이터
    // =====================================
    synergies: [
        // --- Origins ---
        { name: "N.O.V.A.", nameEn: "N.O.V.A.", type: "origin", icon: "🚀", breakpoints: [2, 5], desc: "전투 시작 6초 후 아군에게 파워 서지를 부여합니다. (2) 파워 서지: 공격력 15%, 주문력 15% 증가. (5) 파워 서지: 공격력 40%, 주문력 40% 증가 및 추가 효과.", champions: ["Aatrox", "Caitlyn", "Akali", "Maokai", "Kindred"] },
        { name: "동물특공대", nameEn: "Anima", type: "origin", icon: "🐾", breakpoints: [3, 6], desc: "전투 패배 시 '테크'를 얻습니다. 적 처치 시 추가 테크를 얻습니다. 테크를 모아 동물특공대 무기를 제작하세요. (3) 무기 1개 제작 가능. (6) 무기 2개 제작, 무기 강화.", champions: ["Briar", "Gnar", "Jinx", "Aurora", "Illaoi", "Corki", "Fiora"] },
        { name: "암흑의 별", nameEn: "Dark Star", type: "origin", icon: "🌑", breakpoints: [2, 4, 6, 9], desc: "적 최대 체력의 일정 비율 이하인 적을 집어삼키는 블랙홀을 생성합니다. (2) 10% 이하 처형. (4) 20% 이하 처형, AD/AP +15. (6) 30% 이하 처형, AD/AP +30. (9) 50% 이하 처형, AD/AP +60.", champions: ["Cho'Gath", "Lissandra", "Mordekaiser", "Zoe", "Kai'Sa", "Karma", "Jhin", "Vex"] },
        { name: "메카", nameEn: "Mecha", type: "origin", icon: "🤖", breakpoints: [3, 4, 6], desc: "메카 유닛이 얼티밋 폼으로 변신합니다. 변신 시 체력과 능력이 강화되지만 팀 슬롯 2개를 차지합니다. (3) 변신 가능. (4) 강화된 변신. (6) 초월 변신, 추가 능력 해금.", champions: ["Jax", "Rumble", "Urgot", "Aurelion Sol", "Graves"] },
        { name: "밉플", nameEn: "Meeple", type: "origin", icon: "👾", breakpoints: [3, 5, 7, 10], desc: "우주 비행사가 밉을 유인합니다. 밉은 아군에게 체력과 밉 슬롯을 부여합니다. (3) 밉 2개. (5) 밉 4개, 추가 체력. (7) 밉 6개, 클론 슬롯. (10) 밉 10개, 최대 강화.", champions: ["Poppy", "Veigar", "Meepsie", "Fizz", "Lulu", "Nunu", "Shen"] },
        { name: "원시인", nameEn: "Primordian", type: "origin", icon: "🦎", breakpoints: [2, 3], desc: "피해를 받으면 스웜링을 소환합니다. (2) 스웜링 2마리 소환. (3) 스웜링 4마리 소환, 무료 1~2코스트 유닛 획득 보너스.", champions: ["Rek'Sai", "Bel'Veth", "Tahm Kench", "Morgana"] },
        { name: "사이오닉", nameEn: "Psionic", type: "origin", icon: "🧠", breakpoints: [2, 4], desc: "장착 가능한 사이오닉 아이템을 획득합니다. (2) 사이오닉 아이템 1개. (4) 사이오닉 아이템 2개, 사이오닉 강화.", champions: ["Talon", "Miss Fortune", "Viktor", "Xayah", "Zed"] },
        { name: "우주 그루브", nameEn: "Space Groove", type: "origin", icon: "🎵", breakpoints: [1, 3, 5, 7, 10], desc: "그루브 상태에 진입하여 공격 속도와 체력 재생을 얻습니다. (1) AS +10%. (3) AS +20%, 체력 재생. (5) AS +35%, 강화된 재생. (7) AS +50%, 최대 재생. (10) AS +80%, 궁극 그루브.", champions: ["Nasus", "Teemo", "Gragas", "Gwen", "Samira", "Nami", "Blitzcrank", "Sona"] },
        { name: "별의 관찰자", nameEn: "Stargazer", type: "origin", icon: "🔭", breakpoints: [3, 5, 7, 11], desc: "게임마다 다른 별자리가 활성화됩니다. 관찰자가 강화된 헥스에 배치되면 추가 보너스를 얻습니다. 큰곰자리, 분수자리, 산자리 등 다양한 별자리가 존재합니다.", champions: ["Leona", "Pyke", "Diana", "Rammus", "Bard"] },
        { name: "시간 균열자", nameEn: "Timebreaker", type: "origin", icon: "⏳", breakpoints: [2, 3, 4], desc: "패배 시 무료 새로고침, 승리 시 경험치를 획득합니다. 아군 공격 속도가 증가합니다. (2) 패배: 1 리롤, 승리: 2 XP. (3) 패배: 2 리롤, 승리: 4 XP. (4) 패배: 3 리롤, 승리: 6 XP, AS +20%.", champions: ["Ezreal", "Milio", "Pantheon", "Master Yi", "Riven"] },
        { name: "심판자", nameEn: "Arbiter", type: "origin", icon: "⚖️", breakpoints: [2, 3], desc: "신성한 법칙을 기록합니다. 원인과 결과를 선택하여 아군에게 독특한 효과를 부여합니다. (2) 법칙 1개 선택. (3) 법칙 2개 선택.", champions: ["Twisted Fate", "Zoe", "LeBlanc"] },

        // --- Classes ---
        { name: "보루", nameEn: "Bastion", type: "class", icon: "🛡️", breakpoints: [2, 4, 6], desc: "방어력과 마법 저항력을 얻습니다. 처음 10초 동안 효과가 2배로 적용됩니다. (2) 방어력/마저 +20. (4) 방어력/마저 +40. (6) 방어력/마저 +70, 피해 감소.", champions: ["Aatrox", "Poppy", "Gnar", "Jax", "Maokai", "Shen"] },
        { name: "싸움꾼", nameEn: "Brawler", type: "class", icon: "💪", breakpoints: [2, 4, 6], desc: "팀 전체 추가 체력을 얻습니다. 싸움꾼은 추가 체력을 더 많이 얻습니다. (2) +150 HP. (4) +350 HP. (6) +600 HP, 싸움꾼 추가 보너스.", champions: ["Cho'Gath", "Rek'Sai", "Gragas", "Illaoi", "Urgot", "Nunu"] },
        { name: "도전자", nameEn: "Challenger", type: "class", icon: "⚡", breakpoints: [2, 3, 4, 5], desc: "공격 속도를 얻습니다. 처치 시 새 대상으로 돌진합니다. (2) AS +20%. (3) AS +35%. (4) AS +50%, 돌진 시 추가 AS. (5) AS +70%, 강화 돌진.", champions: ["Briar", "Gwen", "Bel'Veth", "Diana", "Kai'Sa", "Master Yi", "Xayah", "Fiora"] },
        { name: "전도체", nameEn: "Conduit", type: "class", icon: "🔮", breakpoints: [2, 3, 4, 5], desc: "팀 전체 마나 재생을 부여합니다. (2) 초당 3 마나. (3) 초당 5 마나. (4) 초당 8 마나. (5) 초당 12 마나, 첫 스킬 시전 후 마나 환원.", champions: ["Lissandra", "Twisted Fate", "Veigar", "Milio", "Aurora", "Karma", "Nami", "Vex"] },
        { name: "운명직공", nameEn: "Fateweaver", type: "class", icon: "🕸️", breakpoints: [2, 4], desc: "운명의 실을 엮어 특별한 보너스를 제공합니다. (2) 전투 시작 시 아군에게 보호막 부여. (4) 보호막 강화, 추가 능력치 부여.", champions: ["Meepsie", "Kindred", "Morgana"] },
        { name: "약탈자", nameEn: "Marauder", type: "class", icon: "💰", breakpoints: [2, 4, 6], desc: "전투 시 추가 골드를 획득합니다. 약탈자의 공격력이 증가합니다. (2) 전투당 1골드, AD +10%. (4) 전투당 2골드, AD +25%. (6) 전투당 4골드, AD +45%.", champions: ["Jinx", "Mordekaiser", "Rhaast", "Samira", "Riven", "Graves"] },
        { name: "복제자", nameEn: "Replicator", type: "class", icon: "🔄", breakpoints: [2, 4], desc: "스킬이 한번 더 시전됩니다 (위력 감소). (2) 50% 위력으로 재시전. (4) 75% 위력으로 재시전.", champions: ["Viktor", "Aurelion Sol", "Sona"] },
        { name: "도적", nameEn: "Rogue", type: "class", icon: "🗡️", breakpoints: [2, 3, 4, 5], desc: "공격력과 주문력을 얻습니다. (2) AD/AP +15. (3) AD/AP +30. (4) AD/AP +50, 크리티컬 확률 +20%. (5) AD/AP +80, 크리티컬 확률 +40%.", champions: ["Talon", "Teemo", "Akali", "Pyke", "Fizz", "LeBlanc", "Zed"] },
        { name: "목자", nameEn: "Shepherd", type: "class", icon: "🐑", breakpoints: [3, 5, 7], desc: "별의 유대를 소환합니다. (3) 유대 1개 소환, 주변 아군 체력 재생. (5) 유대 2개, 강화된 재생과 보호막. (7) 유대 3개, 전사 소환.", champions: ["Nasus", "Lulu", "Tahm Kench", "Bard"] },
        { name: "저격수", nameEn: "Sniper", type: "class", icon: "🎯", breakpoints: [2, 3, 4, 5], desc: "대상과의 거리에 비례하여 피해가 증가합니다. (2) 칸당 +6%. (3) 칸당 +10%. (4) 칸당 +16%. (5) 칸당 +24%.", champions: ["Caitlyn", "Ezreal", "Miss Fortune", "Corki", "Jhin"] },
        { name: "선봉대", nameEn: "Vanguard", type: "class", icon: "🏰", breakpoints: [2, 4, 6], desc: "보호막을 얻고 보호막 상태에서 내구력이 증가합니다. (2) 300 보호막. (4) 600 보호막, 피해 감소 10%. (6) 1000 보호막, 피해 감소 20%.", champions: ["Leona", "Pantheon", "Maokai", "Rammus", "Blitzcrank"] },
        { name: "항해자", nameEn: "Voyager", type: "class", icon: "🧭", breakpoints: [2, 3, 4, 5, 6], desc: "탱커/파이터에게 보호막, 아군에게 피해 증폭을 부여합니다. (2) 200 보호막, 5% 증폭. (3) 350 보호막, 10% 증폭. (4) 500 보호막, 18% 증폭. (5) 700 보호막, 28% 증폭. (6) 1000 보호막, 40% 증폭.", champions: ["Pantheon", "Maokai", "Rammus", "Blitzcrank"] },
    ],

    // =====================================
    // AUGMENTS - 증강체 데이터
    // =====================================
    augments: [
        // --- Silver ---
        { name: "인지세", nameEn: "Cognitive Tax", tier: "silver", icon: "🪙", desc: "즉시 8골드와 1 경험치를 획득합니다." },
        { name: "인지세+", nameEn: "Cognitive Tax+", tier: "silver", icon: "🪙", desc: "즉시 12골드와 3 경험치를 획득합니다." },
        { name: "재료 뷔페", nameEn: "Component Buffet", tier: "silver", icon: "🔧", desc: "재료 아이템을 받을 때마다 재료 모루를 대신 받습니다. 즉시 랜덤 재료 1개를 획득합니다." },
        { name: "지속 마법", nameEn: "Continuous Conjuration", tier: "silver", icon: "🪄", desc: "쓸데없이 큰 지팡이 1개를 획득합니다. 팀이 38,000 마법 피해를 입히면 2개를 추가로 얻습니다." },
        { name: "행운의 주사위", nameEn: "Feeling Lucky", tier: "silver", icon: "🎲", desc: "12골드를 획득한 후 동전을 던집니다. 앞면이 나오면 3골드를 추가로 얻습니다." },
        { name: "지구력 훈련", nameEn: "Endurance Training", tier: "silver", icon: "💪", desc: "아군의 체력이 100 증가합니다. 전투 진행 시간이 길어질수록 추가 체력을 얻습니다." },
        { name: "성분 분석", nameEn: "Component Analysis", tier: "silver", icon: "🔍", desc: "즉시 2개의 랜덤 아이템 재료를 획득합니다." },
        { name: "사냥 본능", nameEn: "Hunting Instinct", tier: "silver", icon: "🐺", desc: "아군이 적 처치 시 체력을 3% 회복합니다." },
        { name: "우주먼지", nameEn: "Stardust", tier: "silver", icon: "✨", desc: "즉시 6골드를 획득합니다. 매 라운드 1골드를 추가로 얻습니다." },
        { name: "성간 무역", nameEn: "Interstellar Trade", tier: "silver", icon: "🛒", desc: "상점 새로고침 비용이 1골드 감소합니다." },
        { name: "선제 공격", nameEn: "First Strike", tier: "silver", icon: "⚡", desc: "전투 시작 시 아군의 첫 번째 공격이 추가 마법 피해를 입힙니다." },
        { name: "철벽 방어", nameEn: "Iron Wall", tier: "silver", icon: "🧱", desc: "아군의 방어력이 20 증가합니다." },
        { name: "마나 넘침", nameEn: "Mana Overflow", tier: "silver", icon: "💧", desc: "전투 시작 시 아군에게 15 마나를 부여합니다." },
        { name: "골드러시", nameEn: "Gold Rush", tier: "silver", icon: "💎", desc: "즉시 10골드를 획득합니다." },
        { name: "성간 패키지", nameEn: "Astral Package", tier: "silver", icon: "📦", desc: "즉시 1코스트 챔피언 3개와 재료 1개를 획득합니다." },

        // --- Gold ---
        { name: "맑은 정신", nameEn: "Clear Mind", tier: "gold", icon: "🧘", desc: "플레이어 전투 종료 시 벤치에 챔피언이 없다면 3 경험치를 획득합니다." },
        { name: "어수선한 정신", nameEn: "Cluttered Mind", tier: "gold", icon: "🤯", desc: "즉시 랜덤 1코스트 챔피언 4개를 획득합니다. 플레이어 전투 종료 시 벤치가 가득 차 있다면 3 경험치를 획득합니다." },
        { name: "인지 과부하", nameEn: "Cognitive Overload", tier: "gold", icon: "⚡", desc: "7골드, 2성 1코스트 1개, 2코스트 1개, 3코스트 2개, 1 XP, 리롤 1개를 획득합니다." },
        { name: "계약 살인", nameEn: "Contract Killer", tier: "gold", icon: "🗡️", desc: "파이크를 획득합니다. 가장 강한 파이크가 공격 전사로 변환되어 처치 시 골드를 생성합니다." },
        { name: "요리 냄비", nameEn: "Cooking Pot", tier: "gold", icon: "🍳", desc: "매 턴 시작 시, 프라이팬이나 주걱을 들고 있는 아군이 가장 가까운 챔피언에게 영구 체력 40을 부여합니다. 프라이팬 1개를 획득합니다." },
        { name: "이중 투사", nameEn: "Double Gunner", tier: "gold", icon: "🔫", desc: "저격수의 공격이 2번째 대상에게도 50% 피해를 입힙니다." },
        { name: "블랙홀 역장", nameEn: "Black Hole Field", tier: "gold", icon: "🌀", desc: "암흑의 별 챔피언이 적을 처치하면 블랙홀이 주변 적에게 추가 피해를 입힙니다." },
        { name: "암흑 물질", nameEn: "Dark Matter", tier: "gold", icon: "💫", desc: "전투 시작 시 랜덤 적 3명에게 마법 피해를 입히고 5초간 약화시킵니다." },
        { name: "우주 조화", nameEn: "Cosmic Harmony", tier: "gold", icon: "🌌", desc: "아군이 체력 50% 이하가 되면 치유와 보호막을 받습니다." },
        { name: "초광속 돌진", nameEn: "Lightspeed Dash", tier: "gold", icon: "💨", desc: "전투 시작 시 모든 아군이 가장 가까운 적에게 돌진하여 마법 피해를 입힙니다." },
        { name: "그루브 파티", nameEn: "Groove Party", tier: "gold", icon: "🎶", desc: "우주 그루브 챔피언의 공격 속도 보너스가 15% 추가로 증가합니다." },
        { name: "시간의 보상", nameEn: "Time's Reward", tier: "gold", icon: "⏰", desc: "시간 균열자 챔피언 패배 시 리롤에 추가로 골드를 획득합니다." },
        { name: "기계 강화", nameEn: "Mecha Enhancement", tier: "gold", icon: "🔩", desc: "메카 유닛 변신 시 추가 체력 300과 공격력 20을 얻습니다." },
        { name: "밉의 축복", nameEn: "Meeple Blessing", tier: "gold", icon: "🎁", desc: "밉플 챔피언에게 추가 밉이 부여되어 더 많은 보너스를 얻습니다." },
        { name: "신성한 판결", nameEn: "Divine Judgment", tier: "gold", icon: "⚖️", desc: "심판자의 법칙이 1개 추가로 제공됩니다." },

        // --- Prismatic ---
        { name: "역전 스토리", nameEn: "Comeback Story", tier: "prismatic", icon: "🔥", desc: "팀이 잃은 플레이어 체력 1당 체력 4와 공격 속도 0.4%를 얻습니다." },
        { name: "상업 코어", nameEn: "Commerce Core", tier: "prismatic", icon: "🏪", desc: "즉시 16개의 무료 상점 새로고침을 얻고 이후 매 라운드 2개씩 추가로 얻습니다." },
        { name: "재료 강탈", nameEn: "Component Heist", tier: "prismatic", icon: "🎯", desc: "플레이어 전투 5회 후, 모든 아이템 재료를 각 1개씩 획득합니다." },
        { name: "동반자 만들기", nameEn: "Construct a Companion", tier: "prismatic", icon: "⭐", desc: "다음에 구매하는 1코스트 챔피언이 즉시 3성이 됩니다. 2골드를 획득합니다." },
        { name: "대관식", nameEn: "Coronation", tier: "prismatic", icon: "👑", desc: "전략가의 왕관을 획득합니다. 왕관, 방패, 망토가 착용자에게 추가 공격 속도 20%, 공격력 25%, 주문력 30%를 부여합니다." },
        { name: "장기전", nameEn: "Going Long", tier: "prismatic", icon: "📈", desc: "더 이상 이자를 받지 않습니다. 즉시 13골드를 획득합니다. 라운드 시작마다 4 XP를 획득합니다." },
        { name: "대가", nameEn: "At What Cost", tier: "prismatic", icon: "💀", desc: "즉시 레벨 6이 되고 12 XP를 얻습니다. 이후 증강체를 선택할 수 없습니다." },
        { name: "새싹 키우기", nameEn: "Build a Bud", tier: "prismatic", icon: "🌱", desc: "랜덤 3성 1코스트 챔피언을 획득합니다. 8골드를 획득합니다." },
        { name: "혼돈의 부름", nameEn: "Call to Chaos", tier: "prismatic", icon: "🌪️", desc: "강력하고 무작위적인 보상을 획득합니다." },
        { name: "우주 창조", nameEn: "Cosmic Creation", tier: "prismatic", icon: "🌠", desc: "즉시 4코스트 챔피언 2개와 기본 아이템 3개를 획득합니다." },
        { name: "초월의 문", nameEn: "Gate of Transcendence", tier: "prismatic", icon: "🚪", desc: "5코스트 챔피언 1개를 즉시 획득합니다. 레벨이 2 증가합니다." },
        { name: "블랙홀 붕괴", nameEn: "Black Hole Collapse", tier: "prismatic", icon: "🕳️", desc: "암흑의 별 유닛의 처형 범위가 15% 추가 증가하고, 블랙홀이 폭발하여 추가 마법 피해를 입힙니다." },
        { name: "무한 복제", nameEn: "Infinite Replication", tier: "prismatic", icon: "♾️", desc: "복제자 유닛의 재시전 위력이 100%가 됩니다." },
        { name: "별의 수호자", nameEn: "Star Guardian", tier: "prismatic", icon: "🌟", desc: "별의 관찰자 유닛의 강화 헥스 보너스가 2배로 증가합니다." },
        { name: "시간 역행", nameEn: "Time Reversal", tier: "prismatic", icon: "⏪", desc: "시간 균열자 유닛이 패배해도 체력을 잃지 않습니다. 승리 시 추가 경험치 2를 얻습니다." },
    ],

    // =====================================
    // ITEMS - 아이템 데이터
    // =====================================
    items: [
        // --- Components ---
        { name: "B.F. 대검", nameEn: "B.F. Sword", category: "component", icon: "⚔️", desc: "공격력 +10", recipe: "" },
        { name: "곡궁", nameEn: "Recurve Bow", category: "component", icon: "🏹", desc: "공격 속도 +10%", recipe: "" },
        { name: "쓸데없이 큰 지팡이", nameEn: "Needlessly Large Rod", category: "component", icon: "🪄", desc: "주문력 +10", recipe: "" },
        { name: "눈물", nameEn: "Tear of the Goddess", category: "component", icon: "💧", desc: "마나 +15", recipe: "" },
        { name: "사슬 조끼", nameEn: "Chain Vest", category: "component", icon: "🛡️", desc: "방어력 +20", recipe: "" },
        { name: "음전자 망토", nameEn: "Negatron Cloak", category: "component", icon: "🧥", desc: "마법 저항력 +20", recipe: "" },
        { name: "거인의 허리띠", nameEn: "Giant's Belt", category: "component", icon: "❤️", desc: "체력 +150", recipe: "" },
        { name: "연습용 장갑", nameEn: "Sparring Gloves", category: "component", icon: "🧤", desc: "크리티컬 확률 +20%", recipe: "" },
        { name: "뒤집개", nameEn: "Spatula", category: "component", icon: "🥄", desc: "특성 부여", recipe: "" },
        { name: "프라이팬", nameEn: "Frying Pan", category: "component", icon: "🍳", desc: "유닛의 생존력을 강화합니다", recipe: "" },

        // --- Normal Combined Items ---
        { name: "죽음의 검", nameEn: "Deathblade", category: "normal", icon: "🗡️", desc: "공격력 +55. 적 처치 시 공격력이 추가로 증가합니다.", recipe: "B.F. 대검 + B.F. 대검" },
        { name: "거인 학살자", nameEn: "Giant Slayer", category: "normal", icon: "⚔️", desc: "대상의 최대 체력이 1750 이상이면 추가 피해를 입힙니다.", recipe: "B.F. 대검 + 곡궁" },
        { name: "마법의 칼날", nameEn: "Hextech Gunblade", category: "normal", icon: "🔫", desc: "주문 피해의 33%를 체력으로 회복합니다.", recipe: "B.F. 대검 + 쓸데없이 큰 지팡이" },
        { name: "쇼진의 창", nameEn: "Spear of Shojin", category: "normal", icon: "🔱", desc: "공격 시 추가 마나를 획득합니다.", recipe: "B.F. 대검 + 눈물" },
        { name: "수호 천사", nameEn: "Guardian Angel", category: "normal", icon: "👼", desc: "처음 사망 시 부활하여 체력의 일부를 회복합니다.", recipe: "B.F. 대검 + 사슬 조끼" },
        { name: "피바라기", nameEn: "Bloodthirster", category: "normal", icon: "🩸", desc: "피해의 33%를 체력으로 회복합니다. 체력이 40% 이하가 되면 보호막을 얻습니다.", recipe: "B.F. 대검 + 음전자 망토" },
        { name: "제크의 전령", nameEn: "Zeke's Herald", category: "normal", icon: "📯", desc: "전투 시작 시 인접 아군에게 공격 속도 +30%를 부여합니다.", recipe: "B.F. 대검 + 거인의 허리띠" },
        { name: "무한의 대검", nameEn: "Infinity Edge", category: "normal", icon: "💎", desc: "크리티컬 확률 +35%. 크리티컬 피해 +10%.", recipe: "B.F. 대검 + 연습용 장갑" },
        { name: "급속 연사포", nameEn: "Rapid Firecannon", category: "normal", icon: "🏹", desc: "공격 범위가 증가하고 공격이 빗나가지 않습니다.", recipe: "곡궁 + 곡궁" },
        { name: "구인수의 격노검", nameEn: "Guinsoo's Rageblade", category: "normal", icon: "🔥", desc: "공격마다 공격 속도가 5%씩 영구 증가합니다.", recipe: "곡궁 + 쓸데없이 큰 지팡이" },
        { name: "스태틱의 단검", nameEn: "Statikk Shiv", category: "normal", icon: "⚡", desc: "매 3번째 공격마다 적에게 연쇄 마법 피해를 입힙니다.", recipe: "곡궁 + 눈물" },
        { name: "타이탄의 결의", nameEn: "Titan's Resolve", category: "normal", icon: "🏔️", desc: "공격하거나 피해를 받을 때 공격력과 주문력이 증가합니다 (최대 25스택).", recipe: "곡궁 + 사슬 조끼" },
        { name: "루난의 허리케인", nameEn: "Runaan's Hurricane", category: "normal", icon: "🌪️", desc: "공격이 추가 적에게 튕깁니다.", recipe: "곡궁 + 음전자 망토" },
        { name: "정의의 주먹", nameEn: "Hand of Justice", category: "normal", icon: "✊", desc: "AD/AP +15% 또는 전체 피해 흡혈 15% 중 하나를 얻습니다.", recipe: "곡궁 + 연습용 장갑" },
        { name: "라바돈의 죽음모자", nameEn: "Rabadon's Deathcap", category: "normal", icon: "🎩", desc: "주문력 +50.", recipe: "쓸데없이 큰 지팡이 + 쓸데없이 큰 지팡이" },
        { name: "대천사의 지팡이", nameEn: "Archangel's Staff", category: "normal", icon: "👼", desc: "전투 시작 시 주문력이 매초 증가합니다.", recipe: "쓸데없이 큰 지팡이 + 눈물" },
        { name: "모렐로노미콘", nameEn: "Morellonomicon", category: "normal", icon: "📕", desc: "스킬 피해를 입힌 적에게 화상을 부여하여 최대 체력의 1%를 매초 소모시킵니다.", recipe: "쓸데없이 큰 지팡이 + 거인의 허리띠" },
        { name: "이온 충격기", nameEn: "Ionic Spark", category: "normal", icon: "💥", desc: "주변 적의 마법 저항력을 50% 감소시킵니다.", recipe: "쓸데없이 큰 지팡이 + 음전자 망토" },
        { name: "주문도둑의 검", nameEn: "Jeweled Gauntlet", category: "normal", icon: "💍", desc: "스킬이 치명타를 줄 수 있습니다. 크리티컬 피해 +10%.", recipe: "쓸데없이 큰 지팡이 + 연습용 장갑" },
        { name: "블루 버프", nameEn: "Blue Buff", category: "normal", icon: "🔵", desc: "스킬 사용 후 마나를 20 회복합니다.", recipe: "눈물 + 눈물" },
        { name: "얼어붙은 심장", nameEn: "Frozen Heart", category: "normal", icon: "❄️", desc: "주변 적의 공격 속도를 25% 감소시킵니다.", recipe: "눈물 + 사슬 조끼" },
        { name: "구원", nameEn: "Redemption", category: "normal", icon: "✝️", desc: "일정 시간마다 주변 아군을 회복합니다.", recipe: "눈물 + 거인의 허리띠" },
        { name: "덤불 조끼", nameEn: "Bramble Vest", category: "normal", icon: "🌿", desc: "공격받을 때 주변 적에게 마법 피해를 줍니다. 크리티컬 피해를 무시합니다.", recipe: "사슬 조끼 + 사슬 조끼" },
        { name: "가고일 돌갑옷", nameEn: "Gargoyle Stoneplate", category: "normal", icon: "🗿", desc: "적에게 대상이 될 때마다 방어력/마저가 증가합니다.", recipe: "사슬 조끼 + 음전자 망토" },
        { name: "선풍의 갑옷", nameEn: "Sunfire Cape", category: "normal", icon: "☀️", desc: "매초 주변 적에게 마법 피해를 입히고 치유 감소를 부여합니다.", recipe: "사슬 조끼 + 거인의 허리띠" },
        { name: "용의 발톱", nameEn: "Dragon's Claw", category: "normal", icon: "🐉", desc: "마법 피해를 30% 감소시킵니다.", recipe: "음전자 망토 + 음전자 망토" },
        { name: "워모그의 갑옷", nameEn: "Warmog's Armor", category: "normal", icon: "💚", desc: "매초 체력의 2%를 회복합니다.", recipe: "거인의 허리띠 + 거인의 허리띠" },
        { name: "도적의 장갑", nameEn: "Thief's Gloves", category: "normal", icon: "🧤", desc: "매 라운드 랜덤 조합 아이템 2개를 장착합니다.", recipe: "연습용 장갑 + 연습용 장갑" },
        { name: "어둠의 칼날", nameEn: "Edge of Night", category: "normal", icon: "🌙", desc: "체력이 60% 이하가 되면 잠시 은신하고 공격 속도가 증가합니다.", recipe: "사슬 조끼 + 연습용 장갑" },
        { name: "반짝이는 장막", nameEn: "Quicksilver", category: "normal", icon: "✨", desc: "전투 시작 시 군중 제어 면역 방패를 얻습니다.", recipe: "음전자 망토 + 연습용 장갑" },
        { name: "힘의 성배", nameEn: "Chalice of Power", category: "normal", icon: "🏆", desc: "전투 시작 시 인접 아군에게 AP +30을 부여합니다.", recipe: "눈물 + 음전자 망토" },
        { name: "체력의 비약", nameEn: "Crownguard", category: "normal", icon: "👑", desc: "스킬 최초 시전 시 보호막을 획득합니다. 보호막이 사라지면 AP가 증가합니다.", recipe: "눈물 + 연습용 장갑" },
        { name: "즈롯 포탈", nameEn: "Zz'Rot Portal", category: "normal", icon: "🕳️", desc: "사망 시 공허충을 소환합니다.", recipe: "거인의 허리띠 + 곡궁" },
        { name: "최후의 속삭임", nameEn: "Last Whisper", category: "normal", icon: "🏹", desc: "크리티컬 시 대상의 방어력을 50% 감소시킵니다.", recipe: "곡궁 + 연습용 장갑" },

        // --- Radiant Items ---
        { name: "래디언트 무한의 대검", nameEn: "Radiant Infinity Edge", category: "radiant", icon: "✨", desc: "크리티컬 확률 +75%. 크리티컬 피해 +30%. 강화된 무한의 대검.", recipe: "무한의 대검의 래디언트 버전" },
        { name: "래디언트 피바라기", nameEn: "Radiant Bloodthirster", category: "radiant", icon: "✨", desc: "피해 흡혈 50%. 보호막 강화. 피바라기의 래디언트 버전.", recipe: "피바라기의 래디언트 버전" },
        { name: "래디언트 구인수의 격노검", nameEn: "Radiant Guinsoo's", category: "radiant", icon: "✨", desc: "공격마다 AS +8% 영구 증가. 구인수의 래디언트 버전.", recipe: "구인수의 격노검의 래디언트 버전" },
        { name: "래디언트 라바돈의 죽음모자", nameEn: "Radiant Rabadon's", category: "radiant", icon: "✨", desc: "주문력 +100. 라바돈의 래디언트 버전.", recipe: "라바돈의 죽음모자의 래디언트 버전" },
        { name: "래디언트 워모그의 갑옷", nameEn: "Radiant Warmog's", category: "radiant", icon: "✨", desc: "매초 체력 5% 회복. 워모그의 래디언트 버전.", recipe: "워모그의 갑옷의 래디언트 버전" },
        { name: "래디언트 수호 천사", nameEn: "Radiant Guardian Angel", category: "radiant", icon: "✨", desc: "부활 시 체력 100% 회복. 수호 천사의 래디언트 버전.", recipe: "수호 천사의 래디언트 버전" },
        { name: "래디언트 가고일 돌갑옷", nameEn: "Radiant Gargoyle", category: "radiant", icon: "✨", desc: "강화된 방어력/마저 보너스. 가고일의 래디언트 버전.", recipe: "가고일 돌갑옷의 래디언트 버전" },
        { name: "래디언트 블루 버프", nameEn: "Radiant Blue Buff", category: "radiant", icon: "✨", desc: "스킬 사용 후 마나 40 회복. 블루 버프의 래디언트 버전.", recipe: "블루 버프의 래디언트 버전" },

        // --- Artifact Items ---
        { name: "금박 메달", nameEn: "Gold Collector", category: "artifact", icon: "🥇", desc: "적 처치 시 1골드를 획득합니다. 매 라운드 1골드 추가 획득.", recipe: "아티팩트" },
        { name: "무한의 눈", nameEn: "Infinity Force", category: "artifact", icon: "💠", desc: "공격력, 주문력, 공격 속도, 마나가 모두 증가합니다.", recipe: "아티팩트" },
        { name: "영원의 겨울", nameEn: "Eternal Winter", category: "artifact", icon: "❄️", desc: "스킬 피해를 받은 적을 빙결시킵니다.", recipe: "아티팩트" },
        { name: "우르프의 천사", nameEn: "Urf's Angel", category: "artifact", icon: "🐟", desc: "스킬 시전 시 마나 비용이 50% 감소하고 주문력이 증가합니다.", recipe: "아티팩트" },
        { name: "대멸절의 검", nameEn: "Deathfire Grasp", category: "artifact", icon: "🔥", desc: "스킬 피해를 입힌 적의 받는 마법 피해가 20% 증가합니다.", recipe: "아티팩트" },
        { name: "전략가의 왕관", nameEn: "Tactician's Crown", category: "artifact", icon: "👑", desc: "팀 최대 유닛 수가 1 증가합니다.", recipe: "아티팩트" },
        { name: "만물상", nameEn: "Anima Visage", category: "artifact", icon: "🌿", desc: "최대 체력의 12%를 5초마다 회복합니다.", recipe: "아티팩트" },
        { name: "천상의 검", nameEn: "Celestial Blade", category: "artifact", icon: "⚔️", desc: "공격 시 마법 피해를 추가하고 적의 방어력을 감소시킵니다.", recipe: "아티팩트" },

        // --- Special Items ---
        { name: "사이오닉 증폭기", nameEn: "Psionic Amplifier", category: "special", icon: "🧠", desc: "사이오닉 특성 아이템. 주문력 +30, 스킬 피해 증가 +15%.", recipe: "사이오닉 특성 보상" },
        { name: "사이오닉 집중기", nameEn: "Psionic Focus", category: "special", icon: "🧠", desc: "사이오닉 특성 아이템. 스킬 피해를 입힌 적에게 마나를 훔칩니다.", recipe: "사이오닉 특성 보상" },
        { name: "동물특공대 크로스보우", nameEn: "Battle Bunny Crossbow", category: "special", icon: "🐰", desc: "동물특공대 무기. 공격 시 추가 물리 피해와 방어력 감소를 부여합니다.", recipe: "동물특공대 테크 조합" },
        { name: "로켓 스웜", nameEn: "Rocket Swarm", category: "special", icon: "🚀", desc: "동물특공대 무기. 스킬 시전 시 미사일을 발사하여 주변 적에게 마법 피해를 입힙니다.", recipe: "동물특공대 테크 조합" },
        { name: "그루브 마이크", nameEn: "Groove Microphone", category: "special", icon: "🎤", desc: "우주 그루브 특수 아이템. 그루브 상태에서 추가 공격 속도와 이동 속도를 얻습니다.", recipe: "우주 그루브 보상" },
        { name: "스타더스트 코어", nameEn: "Stardust Core", category: "special", icon: "⭐", desc: "별의 관찰자 특수 아이템. 강화된 헥스에 배치 시 추가 스탯 보너스를 얻습니다.", recipe: "별의 관찰자 보상" },
    ],

    // =====================================
    // GODS - 신들의 성역 데이터
    // =====================================
    gods: [
        { name: "소라카", nameEn: "Soraka", title: "별의 신 (God of Stars)", icon: CDN.godIcon("Soraka"), color: "#f7c948", desc: "체력과 골드를 제공합니다. 연패 전략에 이상적입니다. 패배할수록 더 많은 보상을 받으며, 신의 축복으로 대규모 체력 회복과 골드를 제공합니다.", rewards: ["체력 회복", "골드", "연패 보상"] },
        { name: "아리", nameEn: "Ahri", title: "풍요의 신 (God of Opulence)", icon: CDN.godIcon("Ahri"), color: "#c471ed", desc: "골드, 경험치, 리롤을 풍성하게 제공합니다. 경제 전략에 적합하며, 다양한 자원을 유연하게 활용할 수 있습니다.", rewards: ["골드", "경험치", "리롤"] },
        { name: "아우렐리온 솔", nameEn: "Aurelion Sol", title: "경이의 신 (God of Wonders)", icon: CDN.godIcon("AurelionSol"), color: "#7b61ff", desc: "다양한 퀘스트를 제시하고, 완료 시 보상을 제공합니다. 도전적인 목표를 달성할수록 강력한 보상을 얻을 수 있습니다.", rewards: ["퀘스트", "도전 보상", "특수 보상"] },
        { name: "야스오", nameEn: "Yasuo", title: "심연의 신 (God of the Abyss)", icon: CDN.godIcon("Yasuo"), color: "#12d8fa", desc: "보드 위의 특정 헥스를 강화합니다. 강화된 헥스에 배치된 유닛은 추가 능력치를 얻어 전략적 배치가 중요합니다.", rewards: ["강화 헥스", "배치 보너스", "전략적 이점"] },
        { name: "바루스", nameEn: "Varus", title: "사랑의 신 (God of Love)", icon: CDN.godIcon("Varus"), color: "#ff6b9d", desc: "유닛 기반 보상(유닛, 복사기)을 제공합니다. 특정 챔피언을 빠르게 확보하거나 업그레이드하는 데 유용합니다.", rewards: ["유닛", "복사기", "챔피언 보상"] },
        { name: "이블린", nameEn: "Evelynn", title: "유혹의 신 (God of Temptation)", icon: CDN.godIcon("Evelynn"), color: "#ff4757", desc: "고위험 고보상. 체력을 소모하는 대신 높은 가치의 보상을 제공합니다. 체력 관리가 중요하며 도박적인 선택입니다.", rewards: ["고위험", "고보상", "체력 소모"] },
        { name: "에코", nameEn: "Ekko", title: "시간의 신 (God of Time)", icon: CDN.godIcon("Ekko"), color: "#38ef7d", desc: "스케일링 보상을 제공합니다. 시간이 지날수록 보상의 가치가 증가하며, 후반 게임에서 큰 이점을 얻습니다.", rewards: ["스케일링", "후반 강화", "시간 보상"] },
        { name: "케일", nameEn: "Kayle", title: "정의의 신 (God of Justice)", icon: CDN.godIcon("Kayle"), color: "#ffa726", desc: "아이템 재료를 제공합니다. 원하는 아이템 조합을 빠르게 완성할 수 있어 아이템 의존적인 구성에 유리합니다.", rewards: ["아이템 재료", "장비 강화", "조합 완성"] },
        { name: "쓰레쉬", nameEn: "Thresh", title: "미지의 신 (God of Mystery)", icon: CDN.godIcon("Thresh"), color: "#b0bec5", desc: "무작위 서프라이즈를 제공합니다. 어떤 보상이 나올지 예측할 수 없지만, 때때로 매우 강력한 보상이 등장합니다.", rewards: ["랜덤 보상", "서프라이즈", "예측 불가"] },
    ],
};
