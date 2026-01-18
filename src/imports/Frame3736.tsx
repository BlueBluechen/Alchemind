import svgPaths from "./svg-bwfslvjmt5";

function Frame1() {
  return <div className="absolute left-[181px] size-[100px] top-[406px]" />;
}

function Mic() {
  return (
    <div className="absolute left-[281px] size-[48px] top-[646px]" data-name="Mic">
      <div className="absolute inset-[0_0_-16.67%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 56">
          <g filter="url(#filter0_d_1_51)" id="Mic">
            <path d={svgPaths.p241bdd80} id="Icon" stroke="var(--stroke-0, #AC7F5E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="56" id="filter0_d_1_51" width="56" x="-4" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="4" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_51" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_51" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-[#6e6d6d] overflow-clip relative rounded-[9px] size-full">
      <Frame1 />
      <div className="absolute h-[244px] left-[72px] top-[290px] w-[283px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 283 244">
          <ellipse cx="141.5" cy="122" fill="var(--fill-0, #D9D9D9)" id="Ellipse 3" rx="141.5" ry="122" />
        </svg>
      </div>
      <div className="absolute flex flex-col font-['Alata:Regular','Noto_Sans_SC:Regular','Noto_Sans_JP:Regular',sans-serif] h-[89px] justify-center leading-[0] left-[137px] text-[48px] text-black top-[396.5px] translate-y-[-50%] w-[173px]" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="css-4hzbpn leading-none">炼丹炉</p>
      </div>
      <div className="absolute bg-[#d9d9d9] h-[73px] left-[70px] rounded-[88px] top-[635px] w-[283px]" />
      <div className="absolute bg-[#d9d9d9] h-[49px] left-[137px] rounded-[9px] top-[24px] w-[148px]" />
      <div className="absolute flex flex-col font-['Alata:Regular','Noto_Sans_JP:Regular','Noto_Sans_SC:Regular',sans-serif] h-[30px] justify-center leading-[0] left-[157px] text-[#dfc85f] text-[24px] top-[831px] translate-y-[-50%] w-[124px]" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="css-4hzbpn leading-none">我的丹药库</p>
      </div>
      <Mic />
      <div className="absolute css-g0mm18 flex flex-col font-['Alata:Regular','Noto_Sans_SC:Regular','Noto_Sans_JP:Regular',sans-serif] justify-center leading-[0] left-[153px] text-[24px] text-black top-[49px] translate-y-[-50%]" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="css-ew64yg leading-none">赛博修仙馆</p>
      </div>
      <div className="absolute css-g0mm18 flex flex-col font-['Zen_Kaku_Gothic_Antique:Regular','Noto_Sans_SC:Regular','Noto_Sans_JP:Regular',sans-serif] justify-center leading-[0] left-[181px] text-[#ada6a6] text-[24px] text-center top-[672px] translate-x-[-50%] translate-y-[-50%]" style={{ fontVariationSettings: "'wght' 400" }}>
        <p className="css-ew64yg leading-none">输入你此刻感受</p>
      </div>
    </div>
  );
}