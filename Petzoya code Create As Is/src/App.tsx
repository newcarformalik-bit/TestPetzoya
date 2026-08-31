import svgPaths from "../imports/svg-6rue09hysc";

const parrotImg = "https://images.unsplash.com/photo-1557001232-8b87133123dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxhZnJpY2FuJTIwZ3JleSUyMHBhcnJvdCUyMHBvcnRyYWl0fGVufDF8fHx8MTc4ODE4OTAzMnww&ixlib=rb-4.1.0&q=80&w=1080";

function RulerLine({ className }: { className?: string }) {
  return (
    <div className={className || "overflow-clip relative size-[16px]"} data-name="ruler-line">
      <div className="absolute inset-[6.67%_4.58%_2.5%_4.58%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="14.533" preserveAspectRatio="none" viewBox="0 0 14.533 14.533" width="14.533">
          <path d={svgPaths.p3d687880} fill="#111111" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Back() {
  return (
    <div className="h-[17.472px] relative shrink-0 w-[9.383px]" data-name="Back">
      <svg className="absolute block inset-0 size-full" fill="none" height="17.4723" preserveAspectRatio="none" viewBox="0 0 9.38261 17.4723" width="9.38261">
        <g id="Back">
          <path d={svgPaths.p38282c00} fill="#262626" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0 w-full">
      <Back />
      <div className="h-[46px] relative rounded-tl-[24px] rounded-tr-[24px] shrink-0 w-[371px]" data-name="Header widget">
        <div className="flex flex-row items-center justify-end size-full">
          <div className="content-stretch flex gap-[8px] items-center justify-end pb-[6px] pl-[20px] pr-[12px] pt-[8px] relative size-full">
            <div className="flex-[1_0_0] min-w-px relative" data-name="Progress bar">
              <div className="flex flex-row items-center size-full">
                <div className="content-stretch flex gap-[8px] items-center relative size-full">
                  <div className="bg-white flex-[1_0_0] h-[3px] min-w-px relative rounded-[100px]" />
                  <div className="bg-white flex-[1_0_0] h-[3px] min-w-px relative rounded-[100px]" />
                  <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[100px]" />
                  <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[100px]" />
                  <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[3px] min-w-px relative rounded-[100px]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Back1() {
  return (
    <div className="h-[17.472px] relative shrink-0 w-[9.383px]" data-name="Back">
      <svg className="absolute block inset-0 size-full" fill="none" height="17.4723" preserveAspectRatio="none" viewBox="0 0 9.38261 17.4723" width="9.38261">
        <g id="Back">
          <path d={svgPaths.p38282c00} fill="white" id="Shape" />
        </g>
      </svg>
    </div>
  );
}

function Back2() {
  return (
    <div className="flex items-center justify-center relative shrink-0">
      <div className="-scale-y-100 flex-none rotate-180">
        <div className="h-[17.472px] relative w-[9.383px]" data-name="Back">
          <svg className="absolute block inset-0 size-full" fill="none" height="17.4723" preserveAspectRatio="none" viewBox="0 0 9.38261 17.4723" width="9.38261">
            <g id="Back">
              <path d={svgPaths.p38282c00} fill="white" id="Shape" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex h-[206px] items-center justify-between py-[50px] relative shrink-0 w-[398px]">
      <Back1 />
      <Back2 />
    </div>
  );
}

function MaleSymbol() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" className="absolute inset-0 size-full">
      <circle cx="18" cy="26" r="10" stroke="#4A90E2" strokeWidth="3" fill="none" />
      <line x1="25.07" y1="18.93" x2="38" y2="6" stroke="#4A90E2" strokeWidth="3" strokeLinecap="round" />
      <line x1="30" y1="6" x2="38" y2="6" stroke="#4A90E2" strokeWidth="3" strokeLinecap="round" />
      <line x1="38" y1="6" x2="38" y2="14" stroke="#4A90E2" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Frame8() {
  return (
    <div className="col-1 content-stretch flex gap-[4px] items-start ml-0 mt-0 relative row-1 w-[317px]">
      <p className="[word-break:break-word] font-['Nunito:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#141415] text-[32px] whitespace-nowrap">Bandar</p>
      <div className="relative shrink-0 size-[44px]" data-name="image 12">
        <MaleSymbol />
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Frame8 />
    </div>
  );
}

function Description() {
  return (
    <div className="[word-break:break-word] content-stretch flex gap-[4.378px] items-start relative shrink-0 w-full whitespace-nowrap" data-name="description">
      <p className="font-['Nunito:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#5f5f63] text-[16px]">Gamma</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#a1a1a1] text-[17.513px]">·</p>
      <p className="font-['Nunito:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#5f5f63] text-[16px]">1Y 4M</p>
    </div>
  );
}

function Text() {
  return (
    <div className="content-stretch flex flex-col gap-[4.378px] items-start justify-center relative shrink-0 w-[317px]" data-name="text">
      <Group4 />
      <Description />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[352px]">
      <Text />
    </div>
  );
}

function IconBulkStar() {
  return (
    <div className="relative shrink-0 size-[21.892px]" data-name="icon/bulk/star">
      <svg className="absolute block inset-0 size-full" fill="none" height="21.8919" preserveAspectRatio="none" viewBox="0 0 21.8919 21.8919" width="21.8919">
        <g id="icon/bulk/star">
          <path d={svgPaths.p29c15320} fill="#FFBC11" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Rating1() {
  return (
    <div className="bg-[#f5f5f5] content-stretch flex gap-[4.378px] items-center px-[8.757px] py-[4.378px] relative rounded-[8.757px] shrink-0" data-name="rating">
      <IconBulkStar />
      <p className="[word-break:break-word] font-['Poppins:Regular',sans-serif] leading-[1.3] not-italic relative shrink-0 text-[#5f5f63] text-[15.324px] whitespace-nowrap">3.2</p>
    </div>
  );
}

function Rating() {
  return (
    <div className="content-stretch flex gap-[8.757px] h-[42px] items-center relative shrink-0 w-full" data-name="rating">
      <Rating1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Regular',sans-serif] leading-[1.3] min-w-px not-italic relative text-[#5f5f63] text-[15.324px]">140 reviews</p>
    </div>
  );
}

function Group8() {
  return (
    <div className="relative shrink-0 size-[72px]">
      <svg className="absolute block inset-0 size-full" fill="none" height="72" preserveAspectRatio="none" viewBox="0 0 72 72" width="72">
        <g id="Group 481776">
          <circle cx="36" cy="36" fill="#F3F4F6" id="Ellipse 438" r="36" />
          <g id="Group 481751">
            <path d={svgPaths.p18e0e780} id="Vector 1" stroke="black" strokeLinecap="round" strokeWidth="4" />
            <path d={svgPaths.p218f5f00} id="Vector 5" stroke="black" strokeLinecap="round" strokeWidth="4" />
            <path d={svgPaths.p327fa780} id="Vector 6" stroke="black" strokeLinecap="round" strokeWidth="4" />
            <path d="M31 48L29.5 48" id="Vector 7" stroke="black" strokeLinecap="round" strokeWidth="4" />
            <path d="M38.75 31.25L38.75 32.75" id="Vector 8" stroke="black" strokeLinecap="round" strokeWidth="4" />
            <path d={svgPaths.pcb481a0} id="Vector 2" stroke="black" strokeLinecap="round" strokeWidth="4" />
            <path d={svgPaths.p14adac00} id="Vector 3" stroke="black" strokeLinecap="round" strokeWidth="4" />
            <path d={svgPaths.p3e5bf280} id="Vector 4" stroke="black" strokeLinecap="round" strokeWidth="4" />
            <g id="Rectangle 5725">
              <mask fill="white" id="path-10-inside-1_0_153">
                <rect height="12" rx="2" width="12" x="37" y="38" />
              </mask>
              <rect height="12" mask="url(#path-10-inside-1_0_153)" rx="2" stroke="black" strokeWidth="6" width="12" x="37" y="38" />
            </g>
            <g id="Rectangle 5726">
              <mask fill="white" id="path-11-inside-2_0_153">
                <rect height="12" rx="2" width="12" x="22" y="23" />
              </mask>
              <rect height="12" mask="url(#path-11-inside-2_0_153)" rx="2" stroke="black" strokeWidth="6" width="12" x="22" y="23" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

function PetDescriptionCard() {
  return (
    <div className="backdrop-blur-[27.365px] bg-[rgba(255,255,255,0.4)] col-1 content-stretch flex flex-col gap-[17.513px] h-[208px] items-center ml-0 mt-0 p-[21.892px] relative rounded-[26.27px] row-1 shadow-[0px_5.473px_43.784px_0px_rgba(0,0,0,0.05)]" data-name="pet-description-card">
      <Frame />
      <Rating />
      <Group8 />
    </div>
  );
}

function Group9() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <PetDescriptionCard />
    </div>
  );
}

function Frame2() {
  return (
    <div className="col-1 content-stretch flex gap-[28px] items-center ml-0 mt-0 relative row-1">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#9e9fa1] text-[14.863px] text-center tracking-[0.6441px] whitespace-nowrap">DETAILS</p>
      <div className="flex h-[35.918px] items-center justify-center relative shrink-0 w-0">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[35.918px]">
            <div className="absolute inset-[-1.24px_0_0_0]">
              <svg className="block size-full" fill="none" height="1.23856" preserveAspectRatio="none" viewBox="0 0 35.9182 1.23856" width="35.9182">
                <line id="Line 12" stroke="#EFF1F5" strokeWidth="1.23856" x2="35.9182" y1="0.61928" y2="0.61928" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#587eff] text-[14.863px] text-center text-shadow-[0px_4.954px_18.578px_rgba(115,80,255,0.2)] tracking-[0.6441px] whitespace-nowrap">HEALTH CARD</p>
      <div className="flex h-[35.918px] items-center justify-center relative shrink-0 w-0">
        <div className="flex-none rotate-90">
          <div className="h-0 relative w-[35.918px]">
            <div className="absolute inset-[-1.24px_0_0_0]">
              <svg className="block size-full" fill="none" height="1.23856" preserveAspectRatio="none" viewBox="0 0 35.9182 1.23856" width="35.9182">
                <line id="Line 12" stroke="#EFF1F5" strokeWidth="1.23856" x2="35.9182" y1="0.61928" y2="0.61928" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[14.863px] text-[rgba(0,0,0,0.35)] text-center tracking-[0.6441px] whitespace-nowrap">STATUS</p>
    </div>
  );
}

function Group5() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <Frame2 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center py-[26px] relative shrink-0">
      <Group5 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center justify-end relative shrink-0 w-full">
      <Frame1 />
      <div className="h-0 relative shrink-0 w-[368px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" height="1" preserveAspectRatio="none" viewBox="0 0 368 1" width="368">
            <line id="Line 14" stroke="#EDEDED" x2="368" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function WhatDoYouWantToTrain() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="What-Do-You-Want-to-Train">
      <p className="[word-break:break-word] col-1 font-['Nunito:Bold',sans-serif] font-bold leading-[normal] ml-0 mt-0 relative row-1 text-[#1d1617] text-[16px] w-[220px]">Categories</p>
    </div>
  );
}

function Bg() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Bg">
      <div className="col-1 h-[132px] ml-0 mt-0 opacity-20 relative rounded-[20px] row-1 w-[368px]" style={{ backgroundImage: "linear-gradient(122.45837860055019deg, rgb(105, 219, 79) 10.783%, rgb(187, 235, 71) 86.182%)" }} />
    </div>
  );
}

function Group() {
  return (
    <div className="col-1 h-[51.718px] ml-0 mt-0 relative row-1 w-[45.001px]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" height="51.7182" preserveAspectRatio="none" viewBox="0 0 45.0001 51.7182" width="45.0001">
        <g id="Group">
          <path d={svgPaths.p36d34ff0} fill="#373A3F" id="Vector" />
          <path d={svgPaths.pcefb700} fill="#373A3F" id="Vector_2" />
          <path d={svgPaths.p2d722f00} fill="#373A3F" id="Vector_3" />
          <path d={svgPaths.p16c63380} fill="#373A3F" id="Vector_4" />
          <path d={svgPaths.pfc50000} fill="#373A3F" id="Vector_5" />
          <path d={svgPaths.p2444f700} fill="#373A3F" id="Vector_6" />
          <path d={svgPaths.p22d7c00} fill="#373A3F" id="Vector_7" />
          <path d={svgPaths.p15970280} fill="#373A3F" id="Vector_8" />
          <path d={svgPaths.p23c08480} fill="#373A3F" id="Vector_9" />
          <path d={svgPaths.p34873e00} fill="#373A3F" id="Vector_10" />
          <path d={svgPaths.p2e3eb200} fill="#373A3F" id="Vector_11" />
          <path d={svgPaths.p10abf800} fill="#373A3F" id="Vector_12" />
          <path d={svgPaths.p264aa700} fill="#373A3F" id="Vector_13" />
          <path d={svgPaths.p50f6100} fill="#373A3F" id="Vector_14" />
          <path d={svgPaths.p3b305900} fill="#373A3F" id="Vector_15" />
          <path d={svgPaths.p1848f600} fill="#373A3F" id="Vector_16" />
          <path d={svgPaths.p22519e80} fill="#373A3F" id="Vector_17" />
          <path d={svgPaths.p1c50dd00} fill="#373A3F" id="Vector_18" />
          <path d={svgPaths.p6984d00} fill="#373A3F" id="Vector_19" />
          <path d={svgPaths.p185ba100} fill="#373A3F" id="Vector_20" />
          <path d={svgPaths.p1e38ee00} fill="#373A3F" id="Vector_21" />
          <path d={svgPaths.p4590380} fill="#373A3F" id="Vector_22" />
          <path d={svgPaths.p172c1c00} fill="#373A3F" id="Vector_23" />
          <path d={svgPaths.p38ae4000} fill="#373A3F" id="Vector_24" />
        </g>
      </svg>
    </div>
  );
}

function Ellipse1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[27px] mt-[17px] place-items-start relative row-1" data-name="Ellipse">
      <Group />
    </div>
  );
}

function Ellipse() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[227px] mt-0 place-items-start relative row-1" data-name="Ellipse">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[92px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="92" preserveAspectRatio="none" viewBox="0 0 92 92" width="92">
          <circle cx="46" cy="46" fill="white" id="Ellipse 116" opacity="0.5" r="46" />
        </svg>
      </div>
      <Ellipse1 />
    </div>
  );
}

function WorkoutText() {
  return (
    <div className="[word-break:break-word] col-1 font-['Nunito:Bold',sans-serif] font-bold grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1 whitespace-nowrap" data-name="Workout-Text">
      <p className="col-1 leading-[normal] ml-0 mt-0 relative row-1 text-[#1d1617] text-[16px]">Vaccination</p>
      <p className="col-1 leading-[normal] ml-0 mt-[26px] relative row-1 text-[#7b6f72] text-[12px]">3 / 8 Vaccines</p>
    </div>
  );
}

function ButtonBg() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Button-Bg">
      <div className="bg-white col-1 h-[35px] ml-0 mt-0 relative rounded-[50px] row-1 w-[94px]" />
    </div>
  );
}

function ButtonText() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[10px] place-items-start relative row-1" data-name="Button-Text">
      <p className="[word-break:break-word] col-1 font-['Poppins:Medium',sans-serif] leading-[15px] ml-0 mt-0 not-italic relative row-1 text-[#373a3f] text-[10px] whitespace-nowrap">View more</p>
    </div>
  );
}

function ButtonViewmore() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[59px] place-items-start relative row-1" data-name="Button-Viewmore">
      <ButtonBg />
      <ButtonText />
    </div>
  );
}

function Group10() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
      <WorkoutText />
      <ButtonViewmore />
    </div>
  );
}

function Group11() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[20px] place-items-start relative row-1">
      <Ellipse />
      <Group10 />
    </div>
  );
}

function Group12() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1">
      <Bg />
      <Group11 />
    </div>
  );
}

function LowerbodyCard() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Lowerbody-Card">
      <Group12 />
    </div>
  );
}

function Bg1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Bg">
      <div className="col-1 h-[132px] ml-0 mt-0 opacity-20 relative rounded-[20px] row-1 w-[368px]" style={{ backgroundImage: "linear-gradient(122.45837860055019deg, rgb(187, 235, 71) 10.783%, rgb(14, 160, 100) 86.182%)" }} />
    </div>
  );
}

function WorkoutText1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[20px] place-items-start relative row-1" data-name="Workout-Text">
      <p className="[word-break:break-word] col-1 font-['Nunito:Bold',sans-serif] font-bold leading-[normal] ml-0 mt-0 relative row-1 text-[#1d1617] text-[16px] whitespace-nowrap">{`Allergies & Conditions`}</p>
    </div>
  );
}

function Ellipse2() {
  return (
    <div className="col-1 ml-[247px] mt-[20px] relative row-1 size-[92px]" data-name="Ellipse">
      <svg className="absolute block inset-0 size-full" fill="none" height="92" preserveAspectRatio="none" viewBox="0 0 92 92" width="92">
        <g id="Ellipse">
          <circle cx="46" cy="46" fill="white" id="Ellipse 116" opacity="0.5" r="46" />
          <g id="Group">
            <path d={svgPaths.p732c300} fill="black" id="Vector" />
            <path d={svgPaths.p2f962cf0} fill="black" id="Vector_2" />
            <path d={svgPaths.p2c114d00} fill="black" id="Vector_3" />
            <path d={svgPaths.p67ddc80} fill="black" id="Vector_4" />
            <path d={svgPaths.ped91280} fill="black" id="Vector_5" />
            <path d={svgPaths.p1db8d800} fill="black" id="Vector_6" />
            <path d={svgPaths.p3556e120} fill="black" id="Vector_7" />
            <path d={svgPaths.p28bd9ff0} fill="black" id="Vector_8" />
            <path d={svgPaths.p1d9bdf80} fill="black" id="Vector_9" />
            <path d={svgPaths.p17bf2080} fill="black" id="Vector_10" />
            <path d={svgPaths.p183e0500} fill="black" id="Vector_11" />
            <path d={svgPaths.p2ffedc00} fill="black" id="Vector_12" />
            <path d={svgPaths.p3be1f880} fill="black" id="Vector_13" />
            <path d={svgPaths.p17eccc70} fill="black" id="Vector_14" />
            <path d={svgPaths.p3ad5300} fill="black" id="Vector_15" />
            <path d={svgPaths.p29babbf0} fill="black" id="Vector_16" />
            <path d={svgPaths.p24d06d80} fill="black" id="Vector_17" />
            <path d={svgPaths.p21376400} fill="black" id="Vector_18" />
            <path d={svgPaths.p195ba600} fill="black" id="Vector_19" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonBg1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Button-Bg">
      <div className="bg-white col-1 h-[35px] ml-0 mt-0 relative rounded-[50px] row-1 w-[94px]" />
    </div>
  );
}

function ButtonText1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[10px] place-items-start relative row-1" data-name="Button-Text">
      <p className="[word-break:break-word] col-1 font-['Poppins:Medium',sans-serif] leading-[15px] ml-0 mt-0 not-italic relative row-1 text-[#373a3f] text-[10px] whitespace-nowrap">View more</p>
    </div>
  );
}

function ButtonViewmore1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[79px] place-items-start relative row-1" data-name="Button-Viewmore">
      <ButtonBg1 />
      <ButtonText1 />
    </div>
  );
}

function LowerbodyCard1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Lowerbody-Card">
      <Bg1 />
      <WorkoutText1 />
      <Ellipse2 />
      <ButtonViewmore1 />
    </div>
  );
}

function Bg2() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Bg">
      <div className="col-1 h-[132px] ml-0 mt-0 opacity-20 relative rounded-[20px] row-1 w-[368px]" style={{ backgroundImage: "linear-gradient(122.45837860055019deg, rgb(14, 160, 100) 10.783%, rgb(105, 219, 79) 86.182%)" }} />
    </div>
  );
}

function WorkoutText2() {
  return (
    <div className="[word-break:break-word] col-1 font-['Nunito:Bold',sans-serif] font-bold grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[20px] place-items-start relative row-1 whitespace-nowrap" data-name="Workout-Text">
      <p className="col-1 leading-[normal] ml-0 mt-0 relative row-1 text-[#1d1617] text-[16px]">Medications</p>
      <p className="col-1 leading-[normal] ml-0 mt-[26px] relative row-1 text-[#7b6f72] text-[12px]">{`Your Pet's Medication History`}</p>
    </div>
  );
}

function Ellipse3() {
  return (
    <div className="col-1 ml-[247px] mt-[20px] relative row-1 size-[92px]" data-name="Ellipse">
      <svg className="absolute block inset-0 size-full" fill="none" height="92" preserveAspectRatio="none" viewBox="0 0 92 92" width="92">
        <g id="Ellipse">
          <circle cx="46" cy="46" fill="white" id="Ellipse 116" opacity="0.5" r="46" />
          <g id="Group">
            <path d={svgPaths.p178e3880} fill="black" id="Vector" />
            <path d={svgPaths.p1fe32b40} fill="black" id="Vector_2" />
            <path d={svgPaths.p1bee3c00} fill="black" id="Vector_3" />
            <path d={svgPaths.p1c01f500} fill="black" id="Vector_4" />
            <path d={svgPaths.p3874b980} fill="black" id="Vector_5" />
            <path d={svgPaths.p3cbbd280} fill="black" id="Vector_6" />
            <path d={svgPaths.p35d2eb00} fill="black" id="Vector_7" />
            <path d={svgPaths.p17512b80} fill="black" id="Vector_8" />
            <path d={svgPaths.p1919e7c0} fill="black" id="Vector_9" />
            <path d={svgPaths.p2e746220} fill="black" id="Vector_10" />
            <path d={svgPaths.p3673a880} fill="black" id="Vector_11" />
            <path d={svgPaths.p24891300} fill="black" id="Vector_12" />
            <path d={svgPaths.p258a8800} fill="black" id="Vector_13" />
            <path d={svgPaths.p14805400} fill="black" id="Vector_14" />
            <path d={svgPaths.p3a2e7a00} fill="black" id="Vector_15" />
            <path d={svgPaths.p1eddaf80} fill="black" id="Vector_16" />
            <path d={svgPaths.p231fdd00} fill="black" id="Vector_17" />
            <path d={svgPaths.p134f9300} fill="black" id="Vector_18" />
            <path d={svgPaths.p30b88b00} fill="black" id="Vector_19" />
            <path d={svgPaths.p95f1600} fill="black" id="Vector_20" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonBg2() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Button-Bg">
      <div className="bg-white col-1 h-[35px] ml-0 mt-0 relative rounded-[50px] row-1 w-[94px]" />
    </div>
  );
}

function ButtonText2() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[10px] place-items-start relative row-1" data-name="Button-Text">
      <p className="[word-break:break-word] col-1 font-['Poppins:Bold',sans-serif] leading-[15px] ml-0 mt-0 not-italic relative row-1 text-[#373a3f] text-[10px] whitespace-nowrap">View more</p>
    </div>
  );
}

function ButtonViewmore2() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[79px] place-items-start relative row-1" data-name="Button-Viewmore">
      <ButtonBg2 />
      <ButtonText2 />
    </div>
  );
}

function LowerbodyCard2() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Lowerbody-Card">
      <Bg2 />
      <WorkoutText2 />
      <Ellipse3 />
      <ButtonViewmore2 />
    </div>
  );
}

function Bg3() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Bg">
      <div className="col-1 h-[132px] ml-0 mt-0 opacity-20 relative rounded-[20px] row-1 w-[368px]" style={{ backgroundImage: "linear-gradient(122.45837860055019deg, rgb(105, 219, 79) 10.783%, rgb(187, 235, 71) 86.182%)" }} />
    </div>
  );
}

function WorkoutText3() {
  return (
    <div className="[word-break:break-word] col-1 font-['Nunito:Bold',sans-serif] font-bold grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[20px] place-items-start relative row-1 whitespace-nowrap" data-name="Workout-Text">
      <p className="col-1 leading-[normal] ml-0 mt-0 relative row-1 text-[#1d1617] text-[16px]">Medical</p>
      <p className="col-1 leading-[normal] ml-0 mt-[26px] relative row-1 text-[#7b6f72] text-[12px]">{`Your Pet's Medical Records`}</p>
    </div>
  );
}

function Group1() {
  return (
    <div className="col-1 h-[48.268px] ml-0 mt-0 relative row-1 w-[44.391px]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" height="48.268" preserveAspectRatio="none" viewBox="0 0 44.39 48.268" width="44.39">
        <g id="Group">
          <path d={svgPaths.p1d84f600} fill="black" id="Vector" />
          <path d={svgPaths.p1bd2db00} fill="black" id="Vector_2" />
          <path d={svgPaths.p14fad100} fill="black" id="Vector_3" />
          <path d={svgPaths.p1f30df00} fill="black" id="Vector_4" />
          <path d={svgPaths.p236bf600} fill="black" id="Vector_5" />
          <path d={svgPaths.p7337200} fill="black" id="Vector_6" />
          <path d={svgPaths.p14e7de00} fill="black" id="Vector_7" />
          <path d={svgPaths.p22bff670} fill="black" id="Vector_8" />
          <path d={svgPaths.p1c1dab00} fill="black" id="Vector_9" />
          <path d={svgPaths.p1f3e4e00} fill="black" id="Vector_10" />
          <path d={svgPaths.p271a1740} fill="black" id="Vector_11" />
          <path d={svgPaths.p9d1b00} fill="black" id="Vector_12" />
          <path d={svgPaths.p3df00380} fill="black" id="Vector_13" />
          <path d={svgPaths.pfea1d80} fill="black" id="Vector_14" />
          <path d={svgPaths.p16e0ca00} fill="black" id="Vector_15" />
          <path d={svgPaths.p2e21a200} fill="black" id="Vector_16" />
        </g>
      </svg>
    </div>
  );
}

function Ellipse5() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[27.45px] mt-[18.38px] place-items-start relative row-1" data-name="Ellipse">
      <Group1 />
    </div>
  );
}

function Ellipse4() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[247px] mt-[20px] place-items-start relative row-1" data-name="Ellipse">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[92px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="92" preserveAspectRatio="none" viewBox="0 0 92 92" width="92">
          <circle cx="46" cy="46" fill="white" id="Ellipse 116" opacity="0.5" r="46" />
        </svg>
      </div>
      <Ellipse5 />
    </div>
  );
}

function ButtonBg3() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Button-Bg">
      <div className="bg-white col-1 h-[35px] ml-0 mt-0 relative rounded-[50px] row-1 w-[94px]" />
    </div>
  );
}

function ButtonText3() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[10px] place-items-start relative row-1" data-name="Button-Text">
      <p className="[word-break:break-word] col-1 font-['Poppins:Medium',sans-serif] leading-[15px] ml-0 mt-0 not-italic relative row-1 text-[#373a3f] text-[10px] whitespace-nowrap">View more</p>
    </div>
  );
}

function ButtonViewmore3() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[79px] place-items-start relative row-1" data-name="Button-Viewmore">
      <ButtonBg3 />
      <ButtonText3 />
    </div>
  );
}

function LowerbodyCard3() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Lowerbody-Card">
      <Bg3 />
      <WorkoutText3 />
      <Ellipse4 />
      <ButtonViewmore3 />
    </div>
  );
}

function Bg4() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Bg">
      <div className="col-1 h-[132px] ml-0 mt-0 opacity-20 relative rounded-[20px] row-1 w-[368px]" style={{ backgroundImage: "linear-gradient(122.45837860055019deg, rgb(14, 160, 100) 10.783%, rgb(105, 219, 79) 86.182%)" }} />
    </div>
  );
}

function WorkoutText4() {
  return (
    <div className="[word-break:break-word] col-1 font-['Nunito:Bold',sans-serif] font-bold grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[20px] place-items-start relative row-1 whitespace-nowrap" data-name="Workout-Text">
      <p className="col-1 leading-[normal] ml-0 mt-0 relative row-1 text-[#1d1617] text-[16px]">Appointments</p>
      <p className="col-1 leading-[normal] ml-0 mt-[26px] relative row-1 text-[#7b6f72] text-[12px]">{` `}</p>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute inset-[12%_17.33%_13%_16%]">
      <div className="absolute inset-[-2.52%_-2.83%]">
        <svg className="block size-full" fill="none" height="41.75" preserveAspectRatio="none" viewBox="0 0 37.3333 41.75" width="37.3333">
          <g id="Group 481723">
            <path d={svgPaths.p29b10540} id="Vector" stroke="#373A3F" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p375f0300} fill="#373A3F" id="Vector_2" />
            <path d={svgPaths.p65407e8} fill="#373A3F" id="Vector_3" />
            <path d={svgPaths.p16d053f0} fill="#373A3F" id="Vector_4" />
            <path d={svgPaths.p36fcf200} fill="#373A3F" id="Vector_5" />
            <path d={svgPaths.p13a35400} fill="#373A3F" id="Vector_6" />
            <path d={svgPaths.p3cda3480} fill="#373A3F" id="Vector_7" />
            <path d={svgPaths.p17415c70} fill="#373A3F" id="Vector_8" />
            <path d={svgPaths.p55d0f30} fill="#373A3F" id="Vector_9" />
            <path d={svgPaths.p6838df0} fill="#373A3F" id="Vector_10" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function CalendarCalendarEvent() {
  return (
    <div className="col-1 ml-[21px] mt-[18px] overflow-clip relative row-1 size-[53px]" data-name="Calendar / Calendar_Event">
      <Group6 />
    </div>
  );
}

function Ellipse6() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[247px] mt-[20px] place-items-start relative row-1" data-name="Ellipse">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[92px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="92" preserveAspectRatio="none" viewBox="0 0 92 92" width="92">
          <circle cx="46" cy="46" fill="white" id="Ellipse 116" opacity="0.5" r="46" />
        </svg>
      </div>
      <CalendarCalendarEvent />
    </div>
  );
}

function ButtonBg4() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Button-Bg">
      <div className="bg-white col-1 h-[35px] ml-0 mt-0 relative rounded-[50px] row-1 w-[94px]" />
    </div>
  );
}

function ButtonText4() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[10px] place-items-start relative row-1" data-name="Button-Text">
      <p className="[word-break:break-word] col-1 font-['Poppins:Bold',sans-serif] leading-[15px] ml-0 mt-0 not-italic relative row-1 text-[#373a3f] text-[10px] whitespace-nowrap">View more</p>
    </div>
  );
}

function ButtonViewmore4() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[79px] place-items-start relative row-1" data-name="Button-Viewmore">
      <ButtonBg4 />
      <ButtonText4 />
    </div>
  );
}

function LowerbodyCard4() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Lowerbody-Card">
      <Bg4 />
      <WorkoutText4 />
      <Ellipse6 />
      <ButtonViewmore4 />
    </div>
  );
}

function Bg5() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Bg">
      <div className="col-1 h-[132px] ml-0 mt-0 opacity-20 relative rounded-[20px] row-1 w-[368px]" style={{ backgroundImage: "linear-gradient(122.45837860055019deg, rgb(105, 219, 79) 10.783%, rgb(187, 235, 71) 86.182%)" }} />
    </div>
  );
}

function WorkoutText5() {
  return (
    <div className="[word-break:break-word] col-1 font-['Nunito:Bold',sans-serif] font-bold grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[20px] place-items-start relative row-1 whitespace-nowrap" data-name="Workout-Text">
      <p className="col-1 leading-[normal] ml-0 mt-0 relative row-1 text-[#1d1617] text-[16px]">Blood Tests</p>
      <p className="col-1 leading-[normal] ml-0 mt-[26px] relative row-1 text-[#7b6f72] text-[12px]">{` `}</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="col-1 h-[47.954px] ml-0 mt-0 relative row-1 w-[19.456px]" data-name="Group">
      <svg className="absolute block inset-0 size-full" fill="none" height="47.954" preserveAspectRatio="none" viewBox="0 0 19.456 47.954" width="19.456">
        <g id="Group">
          <path d={svgPaths.p384a8000} fill="black" id="Vector" />
          <path d={svgPaths.p2c77b00} fill="black" id="Vector_2" />
          <path d={svgPaths.p2109ae00} fill="black" id="Vector_3" />
          <path d={svgPaths.p1b6b300} fill="black" id="Vector_4" />
          <path d={svgPaths.p773300} fill="black" id="Vector_5" />
          <path d={svgPaths.p13dd4480} fill="black" id="Vector_6" />
          <path d={svgPaths.p24e54880} fill="black" id="Vector_7" />
          <path d={svgPaths.p1309e1a0} fill="black" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function Ellipse8() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Ellipse">
      <Group2 />
    </div>
  );
}

function LayerX() {
  return (
    <div className="col-1 flex h-[20.347px] items-center justify-center ml-[21.39px] mt-[4.04px] relative row-1 w-[16.064px]">
      <div className="-scale-y-100 flex-none rotate-180">
        <div className="h-[20.347px] relative w-[16.064px]" data-name="Layer_x0020_1">
          <svg className="absolute block inset-0 size-full" fill="none" height="20.3474" preserveAspectRatio="none" viewBox="0 0 16.0638 20.3474" width="16.0638">
            <g id="Layer_x0020_1">
              <path d={svgPaths.p26940f00} fill="black" id="Vector" />
              <path d={svgPaths.pf9f2780} fill="black" id="Vector_2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[30px] mt-[22px] place-items-start relative row-1">
      <Ellipse8 />
      <LayerX />
    </div>
  );
}

function Ellipse7() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[247px] mt-[20px] place-items-start relative row-1" data-name="Ellipse">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[92px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="92" preserveAspectRatio="none" viewBox="0 0 92 92" width="92">
          <circle cx="46" cy="46" fill="white" id="Ellipse 116" opacity="0.5" r="46" />
        </svg>
      </div>
      <Group7 />
    </div>
  );
}

function ButtonBg5() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Button-Bg">
      <div className="bg-white col-1 h-[35px] ml-0 mt-0 relative rounded-[50px] row-1 w-[94px]" />
    </div>
  );
}

function ButtonText5() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[10px] place-items-start relative row-1" data-name="Button-Text">
      <p className="[word-break:break-word] col-1 font-['Poppins:Medium',sans-serif] leading-[15px] ml-0 mt-0 not-italic relative row-1 text-[#373a3f] text-[10px] whitespace-nowrap">View more</p>
    </div>
  );
}

function ButtonViewmore5() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[79px] place-items-start relative row-1" data-name="Button-Viewmore">
      <ButtonBg5 />
      <ButtonText5 />
    </div>
  );
}

function LowerbodyCard5() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Lowerbody-Card">
      <Bg5 />
      <WorkoutText5 />
      <Ellipse7 />
      <ButtonViewmore5 />
    </div>
  );
}

function Bg6() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Bg">
      <div className="col-1 h-[132px] ml-0 mt-0 opacity-20 relative rounded-[20px] row-1 w-[368px]" style={{ backgroundImage: "linear-gradient(122.45837860055019deg, rgb(187, 235, 71) 10.783%, rgb(14, 160, 100) 86.182%)" }} />
    </div>
  );
}

function WorkoutText6() {
  return (
    <div className="[word-break:break-word] col-1 font-['Nunito:Bold',sans-serif] font-bold grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[20px] place-items-start relative row-1 whitespace-nowrap" data-name="Workout-Text">
      <p className="col-1 leading-[normal] ml-0 mt-0 relative row-1 text-[#1d1617] text-[16px]">Measurements</p>
      <p className="col-1 leading-[normal] ml-0 mt-[26px] relative row-1 text-[#7b6f72] text-[12px]">{` `}</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[23px] place-items-start relative row-1" data-name="Group">
      <div className="col-1 h-[6.292px] ml-[20.32px] mt-[3.99px] relative row-1 w-[1.836px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="6.29222" preserveAspectRatio="none" viewBox="0 0 1.83574 6.29222" width="1.83574">
          <path d={svgPaths.p1ca94100} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[4.238px] ml-[29.47px] mt-[8.77px] relative row-1 w-[4.237px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="4.23836" preserveAspectRatio="none" viewBox="0 0 4.23728 4.23836" width="4.23728">
          <path d={svgPaths.pa13ce00} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[6.293px] ml-[20.32px] mt-[32.2px] relative row-1 w-[1.836px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="6.29329" preserveAspectRatio="none" viewBox="0 0 1.83574 6.29329" width="1.83574">
          <path d={svgPaths.p15ec3200} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[4.238px] ml-[8.77px] mt-[29.47px] relative row-1 w-[4.237px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="4.23836" preserveAspectRatio="none" viewBox="0 0 4.23728 4.23836" width="4.23728">
          <path d={svgPaths.p2df71db0} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[1.836px] ml-[3.99px] mt-[20.32px] relative row-1 w-[6.293px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="1.83572" preserveAspectRatio="none" viewBox="0 0 6.2933 1.83572" width="6.2933">
          <path d={svgPaths.pad5d680} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[4.238px] ml-[8.77px] mt-[8.77px] relative row-1 w-[4.237px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="4.23836" preserveAspectRatio="none" viewBox="0 0 4.23728 4.23836" width="4.23728">
          <path d={svgPaths.p9511880} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[1.836px] ml-[3.99px] mt-[20.32px] relative row-1 w-[6.293px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="1.83572" preserveAspectRatio="none" viewBox="0 0 6.2933 1.83572" width="6.2933">
          <path d={svgPaths.pad5d680} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 ml-[17.23px] mt-[17.23px] relative row-1 size-[8.019px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="8.01887" preserveAspectRatio="none" viewBox="0 0 8.01887 8.01887" width="8.01887">
          <path d={svgPaths.p21386f00} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[6.53px] ml-[20.32px] mt-[12.53px] relative row-1 w-[1.836px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="6.52978" preserveAspectRatio="none" viewBox="0 0 1.83574 6.52978" width="1.83574">
          <path d={svgPaths.p3ffb6080} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[1.836px] ml-[23.41px] mt-[20.32px] relative row-1 w-[6.164px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="1.83572" preserveAspectRatio="none" viewBox="0 0 6.16372 1.83572" width="6.16372">
          <path d={svgPaths.p31d78200} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[1.836px] ml-[32.93px] mt-[37.27px] relative row-1 w-[14.377px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="1.83572" preserveAspectRatio="none" viewBox="0 0 14.377 1.83572" width="14.377">
          <path d={svgPaths.p966ea00} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[1.836px] ml-[32.93px] mt-[40.32px] relative row-1 w-[14.377px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="1.83572" preserveAspectRatio="none" viewBox="0 0 14.377 1.83572" width="14.377">
          <path d={svgPaths.p6151700} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[30.258px] ml-[27.74px] mt-[15.74px] relative row-1 w-[24.754px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="30.2581" preserveAspectRatio="none" viewBox="0 0 24.7542 30.2581" width="24.7542">
          <path d={svgPaths.pbc3f200} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[42.478px] ml-0 mt-0 relative row-1 w-[41.953px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="42.4776" preserveAspectRatio="none" viewBox="0 0 41.9528 42.4776" width="41.9528">
          <path d={svgPaths.p1b40f390} fill="black" id="Vector" />
        </svg>
      </div>
      <div className="col-1 h-[34.501px] ml-[3.99px] mt-[3.99px] relative row-1 w-[33.845px]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" height="34.5008" preserveAspectRatio="none" viewBox="0 0 33.845 34.5008" width="33.845">
          <path d={svgPaths.p12a1cdb0} fill="black" id="Vector" />
        </svg>
      </div>
      <RulerLine className="col-1 ml-[32px] mt-[20px] overflow-clip relative row-1 size-[16px]" />
    </div>
  );
}

function Ellipse9() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[247px] mt-[20px] place-items-start relative row-1" data-name="Ellipse">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[92px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="92" preserveAspectRatio="none" viewBox="0 0 92 92" width="92">
          <circle cx="46" cy="46" fill="white" id="Ellipse 116" opacity="0.5" r="46" />
        </svg>
      </div>
      <Group3 />
    </div>
  );
}

function ButtonBg6() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative row-1" data-name="Button-Bg">
      <div className="bg-white col-1 h-[35px] ml-0 mt-0 relative rounded-[50px] row-1 w-[94px]" />
    </div>
  );
}

function ButtonText6() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[10px] place-items-start relative row-1" data-name="Button-Text">
      <p className="[word-break:break-word] col-1 font-['Poppins:Medium',sans-serif] leading-[15px] ml-0 mt-0 not-italic relative row-1 text-[#373a3f] text-[10px] whitespace-nowrap">View more</p>
    </div>
  );
}

function ButtonViewmore6() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[20px] mt-[79px] place-items-start relative row-1" data-name="Button-Viewmore">
      <ButtonBg6 />
      <ButtonText6 />
    </div>
  );
}

function LowerbodyCard6() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Lowerbody-Card">
      <Bg6 />
      <WorkoutText6 />
      <Ellipse9 />
      <ButtonViewmore6 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full">
      <LowerbodyCard />
      <LowerbodyCard1 />
      <LowerbodyCard2 />
      <LowerbodyCard3 />
      <LowerbodyCard4 />
      <LowerbodyCard5 />
      <LowerbodyCard6 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start leading-[0] relative shrink-0 w-full">
      <WhatDoYouWantToTrain />
      <Frame9 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[449px] items-start left-0 pb-[333px] pl-[15px] pr-[26px] pt-[22px] top-[-3px] w-[428px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          alt="Pet parrot background"
          className="absolute h-[202.18%] left-[114.19%] max-w-none top-[-0.84%] w-[-143.31%]"
          src={parrotImg}
        />
      </div>
      <Frame4 />
      <Frame6 />
      <Group9 />
      <Frame7 />
      <Frame3 />
    </div>
  );
}

export default function App() {
  return (
    <div className="bg-gradient-to-r from-white relative size-full to-white" data-name="Pet profile | Health Card">
      <Frame5 />
    </div>
  );
}
