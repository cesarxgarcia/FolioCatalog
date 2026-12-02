const imgBattery = "https://www.figma.com/api/mcp/asset/b2895634-dbdb-4dd3-871d-325ef6a10a1a.svg";
const imgWifi = "https://www.figma.com/api/mcp/asset/1ebae983-b0ba-4f68-93b4-b6c58ac3400e.svg";
const imgCellularConnection = "https://www.figma.com/api/mcp/asset/0df29614-ce33-4493-b045-d7860eebfcf3.svg";
const imgBattery1 = "https://www.figma.com/api/mcp/asset/49b18cae-9ba8-4828-93e2-3b60fe8383dd.svg";
const imgWifi1 = "https://www.figma.com/api/mcp/asset/fb41e9c4-584e-4774-999e-1b4382c5d6d4.svg";
const imgCellularConnection1 = "https://www.figma.com/api/mcp/asset/e55571d9-cdef-4c50-8221-8cc8cd71feea.svg";
const imgRectangle75 = "https://www.figma.com/api/mcp/asset/3832dcb4-64bf-4158-b41a-ea82541c920e.png";
const imgIcon24Help = "https://www.figma.com/api/mcp/asset/b009b391-be62-4b51-8b8b-2aa214e10bc9.svg";
const imgIcon24ChevronDown = "https://www.figma.com/api/mcp/asset/9d82e546-19d8-4bbc-8f00-50bc66a35810.svg";
const imgDelete = "https://www.figma.com/api/mcp/asset/7ee5ca34-c646-4a0e-b55e-f5971201e8f2.svg";
const img0 = "https://www.figma.com/api/mcp/asset/6720f546-020e-4ce0-bb0c-d837c6be22f5.svg";
const img9 = "https://www.figma.com/api/mcp/asset/89af2c8f-b3bf-4c9e-a8c7-95a934eb4a02.svg";
const imgIcon24XDismiss = "https://www.figma.com/api/mcp/asset/2bfd4aab-0ec9-44ff-a78b-343a69f8c1eb.svg";
const imgButtonOval = "https://www.figma.com/api/mcp/asset/6d74865d-004e-403b-91b7-1616cded6e4f.svg";
const imgDictation = "https://www.figma.com/api/mcp/asset/e9d61b47-9b64-4a80-961c-8d9b998d6b0e.svg";
const imgEmoji = "https://www.figma.com/api/mcp/asset/d97538cd-531b-4573-9827-20e0aa595759.svg";
const imgReturn = "https://www.figma.com/api/mcp/asset/c224c552-7f62-4a96-8816-187ff938ef5d.svg";
const imgSpace = "https://www.figma.com/api/mcp/asset/494f56cd-e888-4780-bdb3-1a0c5e58e940.svg";
const img123 = "https://www.figma.com/api/mcp/asset/7c097584-f779-47e4-a529-db53a21d33c7.svg";
const imgKeyLight = "https://www.figma.com/api/mcp/asset/f52cf6d3-e988-4e06-8a0c-bb2845960f3f.svg";
const imgDeleteButton = "https://www.figma.com/api/mcp/asset/c9b24f4f-9ec9-4578-9967-85bf916e66f0.svg";
const imgShift = "https://www.figma.com/api/mcp/asset/ff414e35-1b7f-4fd6-9b8c-1a33b859ec66.svg";
const imgIcon24Help1 = "https://www.figma.com/api/mcp/asset/f19b1dc5-2711-4467-be43-6b33ed2011ed.svg";
const imgIcon24CheckboxOn = "https://www.figma.com/api/mcp/asset/e08b3eb8-1a34-4263-808d-65f28efcb93d.svg";
const imgIconBigLogo = "https://www.figma.com/api/mcp/asset/30d92cf9-54c3-4c73-ac2a-64d8b843e461.svg";
const imgButtonOval1 = "https://www.figma.com/api/mcp/asset/458619a9-a776-4d83-900e-a2a1787b6112.svg";
const imgLine14 = "https://www.figma.com/api/mcp/asset/83ee16f8-2381-44b0-a03f-de227845b196.svg";
const imgEllipse9 = "https://www.figma.com/api/mcp/asset/0431d159-9712-4da4-9cfe-28627a4f1a67.svg";

function ModuleIPhoneFoundation({ className }: { className?: string }) {
  return (
    <div className={className || "h-[812px] overflow-clip relative rounded-[36px] w-[375px]"} data-node-id="1:481" data-name="module / iPhone foundation">
      <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="1:482" data-name="Home Indicator" />
      <div className="absolute bg-[#f4f4f4] h-[44px] left-0 top-0 w-[375px]" data-node-id="1:483" data-name="top BG" />
      <div className="absolute h-[44px] left-0 top-0 w-[375px]" data-node-id="1:484" data-name="top indicators">
        <div className="absolute h-[11.333px] right-[14.67px] top-[17.33px] w-[24.328px]" data-node-id="1:485" data-name="Battery">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBattery} />
        </div>
        <div className="absolute h-[10.966px] right-[44.03px] top-[17.33px] w-[15.272px]" data-node-id="1:489" data-name="Wifi">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
        </div>
        <div className="absolute h-[10.667px] right-[64.33px] top-[17.67px] w-[17px]" data-node-id="1:493" data-name="Cellular Connection">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['SF_Pro_Text:Semibold'] leading-[normal] left-[48px] not-italic text-[15px] text-black text-center top-[14.33px] tracking-[-0.3px] w-[54px]" data-node-id="1:498">
          9:41
        </p>
      </div>
    </div>
  );
}

function CardHeader({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex flex-col items-start px-[24px] py-[30px] relative w-[351px]"} data-node-id="1:466" data-name="card / header">
      <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="1:467">
        Login
      </p>
    </div>
  );
}

function ModuleIPhoneFoundation1({ className }: { className?: string }) {
  return (
    <div className={className || "h-[812px] overflow-clip relative rounded-[36px] w-[375px]"} data-node-id="1:33" data-name="module / iPhone foundation">
      <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="1:34" data-name="Home Indicator" />
      <div className="absolute bg-[#f4f4f4] h-[44px] left-0 top-0 w-[375px]" data-node-id="1:35" data-name="top BG" />
      <div className="absolute h-[44px] left-0 top-0 w-[375px]" data-node-id="1:36" data-name="top indicators">
        <div className="absolute h-[11.333px] right-[14.67px] top-[17.33px] w-[24.328px]" data-node-id="1:37" data-name="Battery">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBattery1} />
        </div>
        <div className="absolute h-[10.966px] right-[44.03px] top-[17.33px] w-[15.272px]" data-node-id="1:41" data-name="Wifi">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi1} />
        </div>
        <div className="absolute h-[10.667px] right-[64.33px] top-[17.67px] w-[17px]" data-node-id="1:45" data-name="Cellular Connection">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection1} />
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['SF_Pro_Text:Semibold'] leading-[normal] left-[48px] not-italic text-[15px] text-black text-center top-[14.33px] tracking-[-0.3px] w-[54px]" data-node-id="1:50">
          9:41
        </p>
      </div>
    </div>
  );
}

export default function Component08Onb1() {
  return (
    <div className="bg-[#f4ffff] border-[#5cd6d6] border-solid border-t-2 relative size-full" data-node-id="74:2547" data-name="08 onb1">
      <div className="-translate-y-full [word-break:break-word] absolute flex flex-col font-['Roboto_Mono:Medium'] font-medium justify-end leading-[0] left-[calc(50%-880px)] text-[#2d3648] text-[42px] top-[calc(50%-798.5px)] tracking-[-0.84px] whitespace-nowrap" data-node-id="74:2548">
        <p className="leading-[normal]">Onboarding i</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[24px] items-center left-[calc(50%+152px)] top-[calc(50%-21.5px)]" data-node-id="74:2549">
        <div className="content-stretch flex gap-[24px] items-start relative shrink-0" data-node-id="74:2550">
          <div className="bg-[#f4f4f4] border border-black border-solid h-[812px] overflow-clip relative rounded-[24px] shrink-0 w-[375px]" data-node-id="74:2551" data-name="Saving / AutoSaving.edit">
            <div className="absolute h-[642px] left-[11px] top-[55px] w-[351px]" data-node-id="74:2552" data-name="body">
              <div className="absolute h-[321px] left-0 rounded-[18px] top-[119px] w-[351px]" data-node-id="74:2553" data-name="card / autoSaving.edit">
                <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2553;102:977" data-name="component / cardBG">
                  <div className="absolute left-[308px] size-[24px] top-[17px]" data-node-id="I74:2553;102:977;128:528" data-name="icon / 24 / help">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Help} />
                  </div>
                </div>
                <div className="-translate-x-1/2 absolute bottom-[18px] content-stretch flex gap-[18px] items-center left-[calc(50%+0.5px)] overflow-clip" data-node-id="I74:2553;102:86" data-name="hStack.spacing(18)">
                  <button className="bg-[#8b8b8b] content-stretch cursor-pointer flex flex-col items-center px-[36px] py-[12px] relative rounded-[60px] shrink-0 w-[144px]" data-node-id="I74:2553;102:82" data-name="button / fixed">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-left text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2553;102:82;22:52">
                      Back
                    </p>
                  </button>
                  <div className="bg-[#29a5a5] content-stretch flex flex-col items-center opacity-20 px-[36px] py-[12px] relative rounded-[60px] shrink-0 w-[144px]" data-node-id="I74:2553;102:84" data-name="button / fixed">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2553;102:84;22:52">
                      Save
                    </p>
                  </div>
                </div>
                <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[18px] items-start left-1/2 overflow-clip top-[calc(50%+5.5px)]" data-node-id="I74:2553;46:290" data-name="vStack.spacing(18)">
                  <div className="h-[44px] relative shrink-0 w-[303px]" data-node-id="I74:2553;102:29" data-name="component / input / active">
                    <div className="absolute bg-[#535353] h-px left-[12px] top-[43px] w-[273px]" data-node-id="I74:2553;102:29;48:546" data-name="fillet" />
                    <div className="[word-break:break-word] absolute bottom-[12px] flex flex-col font-['Helvetica_Neue:Bold'] justify-end leading-[0] left-[12px] not-italic text-[#535353] text-[16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2553;102:29;48:545">
                      <p className="leading-[normal]">Zip code</p>
                    </div>
                  </div>
                  <div className="h-[44px] relative shrink-0 w-[303px]" data-node-id="I74:2553;102:72" data-name="component / input / inactive">
                    <div className="absolute bg-[#dedede] h-px left-[12px] top-[43px] w-[273px]" data-node-id="I74:2553;102:72;102:16;48:546" data-name="fillet" />
                    <div className="[word-break:break-word] absolute bottom-[13px] flex flex-col font-['Helvetica_Neue:Regular'] justify-end leading-[0] left-[12px] not-italic text-[#535353] text-[16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2553;102:72;102:16;48:545">
                      <p className="leading-[normal]">Company name</p>
                    </div>
                    <div className="absolute left-[261px] size-[24px] top-[12px]" data-node-id="I74:2553;102:72;102:16;102:8" data-name="icon / 24 / chevronDown">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24ChevronDown} />
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="I74:2553;102:0" data-name="card / header">
                  <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:2553;102:0;30:303">
                    Company info
                  </p>
                </div>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Helvetica_Neue:Regular'] justify-center leading-[0] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[18px] text-center top-[62px] tracking-[-0.3px] w-[294px]" data-node-id="74:2554">
                <p className="leading-[1.2]">Now we need to know where you currently work.</p>
              </div>
            </div>
            <div className="absolute h-[291px] left-[-1px] top-[520px] w-[375px]" data-node-id="74:2555" data-name="iOS / numpad">
              <div className="absolute backdrop-blur-[54.366px] bg-[#d1d5db] inset-0" data-node-id="I74:2555;128:53" data-name="background" />
              <div className="absolute contents inset-[2.06%_1.6%_26.8%_1.6%]" data-node-id="I74:2555;128:56" data-name="Keys">
                <div className="absolute inset-[61.86%_13.33%_31.96%_80.27%]" data-node-id="I74:2555;128:57" data-name="Delete">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDelete} />
                </div>
                <div className="absolute inset-[57.39%_34.4%_26.8%_34.4%]" data-node-id="I74:2555;128:70" data-name="0">
                  <div className="absolute inset-[0_0_-2.17%_0]">
                    <img alt="" className="block max-w-none size-full" src={img0} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[15.22%_0_19.57%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="I74:2555;128:72">
                    0
                  </p>
                </div>
                <div className="absolute inset-[38.83%_1.6%_45.02%_67.2%]" data-node-id="I74:2555;128:73" data-name="9">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="I74:2555;128:75">
                    WXYZ
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="I74:2555;128:76">
                    9
                  </p>
                </div>
                <div className="absolute inset-[38.83%_34.4%_45.02%_34.4%]" data-node-id="I74:2555;128:77" data-name="8">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="I74:2555;128:79">
                    TUV
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="I74:2555;128:80">
                    8
                  </p>
                </div>
                <div className="absolute inset-[38.83%_67.2%_45.02%_1.6%]" data-node-id="I74:2555;128:81" data-name="7">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="I74:2555;128:83">
                    PQRS
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="I74:2555;128:84">
                    7
                  </p>
                </div>
                <div className="absolute inset-[20.27%_1.6%_63.57%_67.2%]" data-node-id="I74:2555;128:85" data-name="6">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="I74:2555;128:87">
                    MNO
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="I74:2555;128:88">
                    6
                  </p>
                </div>
                <div className="absolute inset-[20.27%_34.4%_63.57%_34.4%]" data-node-id="I74:2555;128:89" data-name="5">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="I74:2555;128:91">
                    JKL
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="I74:2555;128:92">
                    5
                  </p>
                </div>
                <div className="absolute inset-[20.27%_67.2%_63.57%_1.6%]" data-node-id="I74:2555;128:93" data-name="4">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="I74:2555;128:95">
                    GHI
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="I74:2555;128:96">
                    4
                  </p>
                </div>
                <div className="absolute inset-[2.06%_1.6%_82.13%_67.2%]" data-node-id="I74:2555;128:97" data-name="3">
                  <div className="absolute inset-[0_0_-2.17%_0]">
                    <img alt="" className="block max-w-none size-full" src={img0} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_10.87%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="I74:2555;128:99">
                    DEF
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_32.61%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="I74:2555;128:100">
                    3
                  </p>
                </div>
                <div className="absolute inset-[2.06%_34.4%_82.13%_34.4%]" data-node-id="I74:2555;128:101" data-name="2">
                  <div className="absolute inset-[0_0_-2.17%_0]">
                    <img alt="" className="block max-w-none size-full" src={img0} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_10.87%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="I74:2555;128:103">
                    ABC
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_32.61%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="I74:2555;128:104">
                    2
                  </p>
                </div>
                <div className="absolute inset-[2.06%_67.2%_82.13%_1.6%]" data-node-id="I74:2555;128:105" data-name="1">
                  <div className="absolute inset-[0_0_-2.17%_0]">
                    <img alt="" className="block max-w-none size-full" src={img0} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_10.87%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="I74:2555;128:107">{` `}</p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_32.61%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="I74:2555;128:108">
                    1
                  </p>
                </div>
              </div>
            </div>
            <ModuleIPhoneFoundation1 className="absolute h-[812px] left-[-1px] overflow-clip rounded-[36px] top-[-1px] w-[375px]" />
          </div>
          <div className="bg-[#f4f4f4] border border-black border-solid h-[812px] overflow-clip relative rounded-[24px] shrink-0 w-[375px]" data-node-id="74:2557" data-name="Saving / AutoSaving.edit">
            <div className="absolute h-[642px] left-[11px] top-[55px] w-[351px]" data-node-id="74:2558" data-name="body">
              <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Helvetica_Neue:Regular'] justify-center leading-[0] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[18px] text-center top-[62px] tracking-[-0.3px] w-[294px]" data-node-id="74:2559">
                <p className="leading-[1.2]">I think we found you!</p>
              </div>
              <div className="absolute h-[360px] left-0 rounded-[18px] top-[119px] w-[351px]" data-node-id="74:2560" data-name="card / autoSaving.edit">
                <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="74:2561" data-name="component / cardBG">
                  <div className="absolute left-[308px] size-[24px] top-[17px]" data-node-id="I74:2561;128:528" data-name="icon / 24 / help">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Help} />
                  </div>
                </div>
                <div className="absolute bg-[#29a5a5] bottom-[18px] content-stretch flex flex-col items-center px-[36px] py-[12px] right-[24px] rounded-[60px]" data-node-id="74:2562" data-name="button / flex">
                  <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-center text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2562;41:99">
                    That’s me!
                  </p>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="74:2566" data-name="card / header">
                  <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:2566;30:303">
                    Mary Jane
                  </p>
                </div>
                <div className="absolute h-[59px] left-[24px] top-[101px] w-[128px]" data-node-id="74:2567" data-name="card / subTitleHighlight.box">
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[12px] items-start left-0 not-italic text-black top-0 tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2567;87:147" data-name="vStack.spacing(12)">
                    <p className="leading-none relative shrink-0 text-[18px]" data-node-id="I74:2567;87:148">
                      Working for
                    </p>
                    <p className="leading-[0.8] relative shrink-0 text-[36px]" data-node-id="I74:2567;87:149">
                      OrbisPay
                    </p>
                  </div>
                </div>
                <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[6px] items-start leading-none left-[24px] not-italic overflow-clip text-[18px] text-black top-[196px] tracking-[-0.3px] whitespace-nowrap" data-node-id="74:2568" data-name="vStack.spacing(6)">
                  <p className="font-['Helvetica_Neue:Bold'] relative shrink-0" data-node-id="74:2569">
                    Social Security
                  </p>
                  <p className="font-['Helvetica_Neue:Regular'] relative shrink-0" data-node-id="74:2570">
                    *** ** 1234
                  </p>
                </div>
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[176px] not-italic text-[#8b8b8b] text-[12px] text-center top-[563px] tracking-[-0.3px] whitespace-nowrap" data-node-id="74:2571">
                Not you?
              </p>
            </div>
            <div className="absolute h-[812px] left-[-1px] top-[-1px] w-[375px]" data-node-id="74:2572" data-name="popup / fullScreen">
              <div className="absolute h-[812px] left-0 overflow-clip rounded-[36px] top-0 w-[375px]" data-node-id="74:2573" data-name="component / frost / fullScreen">
                <div className="absolute backdrop-blur-[4.5px] bg-[rgba(255,255,255,0.94)] inset-0" data-node-id="I74:2573;41:85" data-name="frost / fullScreen" />
              </div>
              <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[30px] items-start left-[calc(50%+0.5px)] overflow-clip top-[125px]" data-node-id="74:2574" data-name="vStack.spacing(30)">
                <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] whitespace-nowrap" data-node-id="74:2575">
                  Good news
                </p>
                <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="74:2576" data-name="vStack.spacing(6)">
                  <div className="[word-break:break-word] font-['Helvetica_Neue:Regular'] leading-[0] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.3px] w-[306px] whitespace-pre-wrap" data-node-id="74:2578">
                    <p className="leading-[1.2] mb-0">Although your company isn’t currently registered, we’re expanding every day and would love to get in touch.</p>
                    <p className="leading-[1.2] mb-0">​</p>
                    <p className="leading-[1.2]">Please provide an email that we can reach out to.</p>
                  </div>
                </div>
              </div>
              <div className="absolute right-[50px] size-[24px] top-[72px]" data-node-id="74:2579" data-name="icon / 24 / x-dismiss">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24XDismiss} />
              </div>
              <div className="absolute h-[44px] left-[24px] top-[358px] w-[303px]" data-node-id="74:2580" data-name="component / input / active">
                <div className="absolute bg-[#535353] h-px left-[12px] top-[43px] w-[273px]" data-node-id="I74:2580;48:546" data-name="fillet" />
                <div className="[word-break:break-word] absolute bottom-[12px] flex flex-col font-['Helvetica_Neue:Bold'] justify-end leading-[0] left-[12px] not-italic text-[#535353] text-[16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2580;48:545">
                  <p className="leading-[normal]">newleed@newcompany.com</p>
                </div>
              </div>
              <div className="absolute left-[277px] size-[48px] top-[444px]" data-node-id="74:2581" data-name="button / oval">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgButtonOval} />
              </div>
              <div className="absolute backdrop-blur-[54.366px] bg-[#d1d5db] h-[291px] left-0 top-[521px] w-[375px]" data-node-id="74:2582" data-name="Light / Alphabetic">
                <div className="absolute bottom-0 h-[34px] left-px right-[-1px]" data-node-id="74:2583" data-name="Home Indicator / Light">
                  <div className="-translate-x-1/2 absolute bg-black bottom-[8px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="74:2584" data-name="Home Indicator" />
                </div>
                <div className="absolute contents inset-[2.75%_0.8%_8.25%_0.8%]" data-node-id="74:2585" data-name="Keys">
                  <div className="absolute inset-[82.82%_8%_8.59%_88%]" data-node-id="74:2586" data-name="Dictation">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDictation} />
                  </div>
                  <div className="absolute inset-[82.47%_86.13%_8.25%_6.67%]" data-node-id="74:2595" data-name="Emoji">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEmoji} />
                  </div>
                  <div className="absolute inset-[58.42%_0.8%_27.15%_75.73%]" data-node-id="74:2602" data-name="Return">
                    <div className="absolute inset-[0_0_-2.38%_0]">
                      <img alt="" className="block max-w-none size-full" src={imgReturn} />
                    </div>
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] inset-[26.19%_0_23.81%_0] leading-[21px] not-italic text-[16px] text-black text-center tracking-[-0.32px]" data-node-id="74:2604">
                      Send
                    </p>
                  </div>
                  <div className="absolute inset-[58.42%_25.87%_27.15%_25.6%]" data-node-id="74:2605" data-name="Space">
                    <div className="absolute inset-[0_0_-2.38%_0]">
                      <img alt="" className="block max-w-none size-full" src={imgSpace} />
                    </div>
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] inset-[26.19%_0_23.81%_0] leading-[21px] not-italic text-[16px] text-black text-center tracking-[-0.32px]" data-node-id="74:2607">
                      space
                    </p>
                  </div>
                  <div className="absolute inset-[58.42%_76%_27.15%_0.8%]" data-node-id="74:2608" data-name="123">
                    <div className="absolute inset-[0_0_-2.38%_0]">
                      <img alt="" className="block max-w-none size-full" src={img123} />
                    </div>
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] inset-[26.19%_0_23.81%_0] leading-[21px] not-italic text-[16px] text-black text-center tracking-[-0.32px]" data-node-id="74:2610">
                      123
                    </p>
                  </div>
                  <div className="absolute contents inset-[39.86%_0.8%_45.7%_88%]" data-node-id="74:2611" data-name="Delete">
                    <div className="absolute inset-[39.86%_0.8%_45.7%_88%]" data-node-id="74:2612" data-name="Key Light">
                      <div className="absolute inset-[0_0_-2.38%_0]">
                        <img alt="" className="block max-w-none size-full" src={imgKeyLight} />
                      </div>
                      <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] inset-[26.19%_0_23.81%_0] leading-[21px] not-italic text-[16px] text-black text-center tracking-[-0.32px]" data-node-id="74:2614">{` `}</p>
                    </div>
                    <div className="absolute inset-[44.21%_3.38%_49.95%_90.58%]" data-node-id="74:2615" data-name="Delete Button">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDeleteButton} />
                    </div>
                  </div>
                  <div className="absolute contents inset-[39.86%_88%_45.7%_0.8%]" data-node-id="74:2624" data-name="Shift">
                    <div className="absolute inset-[39.86%_88%_45.7%_0.8%]" data-node-id="74:2625" data-name="Key Light">
                      <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2626" data-name="Rectangle" />
                      <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[48.07%] not-italic right-[51.93%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2627">{` `}</p>
                    </div>
                    <div className="absolute inset-[44.05%_91.06%_50.29%_3.91%]" data-node-id="74:2628" data-name="Shift">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShift} />
                    </div>
                  </div>
                  <div className="absolute inset-[39.86%_15.47%_45.7%_76%]" data-node-id="74:2629" data-name="M">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2630" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[18.75%] not-italic right-[18.75%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2631">
                      M
                    </p>
                  </div>
                  <div className="absolute inset-[39.86%_25.6%_45.7%_65.87%]" data-node-id="74:2632" data-name="N">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2633" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-1/4 not-italic right-[21.88%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2634">
                      N
                    </p>
                  </div>
                  <div className="absolute inset-[39.86%_35.73%_45.7%_55.73%]" data-node-id="74:2635" data-name="B">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2636" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[28.13%] not-italic right-1/4 text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2637">
                      B
                    </p>
                  </div>
                  <div className="absolute inset-[39.86%_45.6%_45.7%_45.87%]" data-node-id="74:2638" data-name="V">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2639" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-1/4 not-italic right-1/4 text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2640">
                      V
                    </p>
                  </div>
                  <div className="absolute inset-[39.86%_55.73%_45.7%_35.73%]" data-node-id="74:2641" data-name="C">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2642" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-1/4 not-italic right-[21.88%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2643">
                      C
                    </p>
                  </div>
                  <div className="absolute inset-[39.86%_65.6%_45.7%_25.87%]" data-node-id="74:2644" data-name="X">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2645" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-1/4 not-italic right-1/4 text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2646">
                      X
                    </p>
                  </div>
                  <div className="absolute inset-[39.86%_75.73%_45.7%_15.73%]" data-node-id="74:2647" data-name="Z">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2648" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[28.13%] not-italic right-1/4 text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2649">
                      Z
                    </p>
                  </div>
                  <div className="absolute inset-[21.31%_5.6%_64.26%_85.87%]" data-node-id="74:2650" data-name="L">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2651" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[31.25%] not-italic right-[28.13%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2652">
                      L
                    </p>
                  </div>
                  <div className="absolute inset-[21.31%_15.73%_64.26%_75.73%]" data-node-id="74:2653" data-name="K">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2654" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[28.13%] not-italic right-1/4 text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2655">
                      K
                    </p>
                  </div>
                  <div className="absolute inset-[21.31%_25.6%_64.26%_65.87%]" data-node-id="74:2656" data-name="J">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2657" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[31.25%] not-italic right-[28.13%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2658">
                      J
                    </p>
                  </div>
                  <div className="absolute inset-[21.31%_35.73%_64.26%_55.73%]" data-node-id="74:2659" data-name="H">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2660" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-1/4 not-italic right-[21.88%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2661">
                      H
                    </p>
                  </div>
                  <div className="absolute inset-[21.31%_45.6%_64.26%_45.87%]" data-node-id="74:2662" data-name="G">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2663" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-1/4 not-italic right-[21.88%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2664">
                      G
                    </p>
                  </div>
                  <div className="absolute inset-[21.31%_55.73%_64.26%_35.73%]" data-node-id="74:2665" data-name="F">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2666" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[31.25%] not-italic right-[28.13%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2667">
                      F
                    </p>
                  </div>
                  <div className="absolute inset-[21.31%_65.6%_64.26%_25.87%]" data-node-id="74:2668" data-name="D">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2669" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-1/4 not-italic right-[21.88%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2670">
                      D
                    </p>
                  </div>
                  <div className="absolute inset-[21.31%_75.73%_64.26%_15.73%]" data-node-id="74:2671" data-name="S">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2672" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[28.13%] not-italic right-1/4 text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2673">
                      S
                    </p>
                  </div>
                  <div className="absolute inset-[21.31%_85.6%_64.26%_5.87%]" data-node-id="74:2674" data-name="A">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2675" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-1/4 not-italic right-1/4 text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2676">
                      A
                    </p>
                  </div>
                  <div className="absolute inset-[2.75%_0.8%_82.82%_90.67%]" data-node-id="74:2677" data-name="P">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2678" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[28.13%] not-italic right-1/4 text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2679">
                      P
                    </p>
                  </div>
                  <div className="absolute inset-[2.75%_10.67%_82.82%_80.8%]" data-node-id="74:2680" data-name="O">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2681" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[21.88%] not-italic right-[21.88%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2682">
                      O
                    </p>
                  </div>
                  <div className="absolute inset-[2.75%_20.8%_82.82%_70.67%]" data-node-id="74:2683" data-name="I">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2684" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[40.63%] not-italic right-[37.5%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2685">
                      I
                    </p>
                  </div>
                  <div className="absolute inset-[2.75%_30.67%_82.82%_60.8%]" data-node-id="74:2686" data-name="U">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2687" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-1/4 not-italic right-[21.88%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2688">
                      U
                    </p>
                  </div>
                  <div className="absolute inset-[2.75%_40.8%_82.82%_50.67%]" data-node-id="74:2689" data-name="Y">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2690" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[28.13%] not-italic right-1/4 text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2691">
                      Y
                    </p>
                  </div>
                  <div className="absolute inset-[2.75%_50.67%_82.82%_40.8%]" data-node-id="74:2692" data-name="T">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2693" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[28.13%] not-italic right-1/4 text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2694">
                      T
                    </p>
                  </div>
                  <div className="absolute inset-[2.75%_60.8%_82.82%_30.67%]" data-node-id="74:2695" data-name="R">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2696" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[28.13%] not-italic right-1/4 text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2697">
                      R
                    </p>
                  </div>
                  <div className="absolute inset-[2.75%_70.67%_82.82%_20.8%]" data-node-id="74:2698" data-name="E">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2699" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[28.13%] not-italic right-[28.13%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2700">
                      E
                    </p>
                  </div>
                  <div className="absolute inset-[2.75%_80.8%_82.82%_10.67%]" data-node-id="74:2701" data-name="W">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2702" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[15.63%] not-italic right-[15.63%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2703">
                      W
                    </p>
                  </div>
                  <div className="absolute inset-[2.75%_90.67%_82.82%_0.8%]" data-node-id="74:2704" data-name="Q">
                    <div className="absolute bg-[#fcfcfe] inset-0 rounded-[4.6px] shadow-[0px_1px_0px_0px_#898a8d]" data-node-id="74:2705" data-name="Rectangle" />
                    <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Regular'] leading-[normal] left-[21.88%] not-italic right-[21.88%] text-[22.5px] text-black text-center top-[calc(50%-13px)] tracking-[-0.5547px] whitespace-nowrap" data-node-id="74:2706">
                      Q
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute h-[812px] left-[-1px] overflow-clip top-[-1px] w-[375px]" data-node-id="74:2707" data-name="module / iPhone foundation">
              <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I74:2707;30:77" data-name="Home Indicator" />
              <div className="absolute bg-white h-[44px] left-0 top-0 w-[375px]" data-node-id="I74:2707;30:62" data-name="top BG" />
              <div className="absolute h-[44px] left-0 top-0 w-[375px]" data-node-id="I74:2707;90:79" data-name="top indicators">
                <div className="absolute h-[11.333px] right-[14.67px] top-[17.33px] w-[24.328px]" data-node-id="I74:2707;30:63" data-name="Battery">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBattery1} />
                </div>
                <div className="absolute h-[10.966px] right-[44.03px] top-[17.33px] w-[15.272px]" data-node-id="I74:2707;30:67" data-name="Wifi">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi1} />
                </div>
                <div className="absolute h-[10.667px] right-[64.33px] top-[17.67px] w-[17px]" data-node-id="I74:2707;30:71" data-name="Cellular Connection">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection1} />
                </div>
                <p className="-translate-x-1/2 [word-break:break-word] absolute font-['SF_Pro_Text:Semibold'] leading-[normal] left-[48px] not-italic text-[15px] text-black text-center top-[14.33px] tracking-[-0.3px] w-[54px]" data-node-id="I74:2707;30:76">
                  9:41
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-start relative shrink-0" data-node-id="74:2708">
          <div className="bg-[#f4f4f4] border border-black border-solid h-[812px] overflow-clip relative rounded-[24px] shrink-0 w-[375px]" data-node-id="74:2709" data-name="Saving / AutoSaving.edit">
            <div className="absolute h-[642px] left-[11px] top-[55px] w-[351px]" data-node-id="74:2710" data-name="body">
              <div className="absolute h-[321px] left-0 rounded-[18px] top-[119px] w-[351px]" data-node-id="74:2711" data-name="card / autoSaving.edit">
                <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2711;102:977" data-name="component / cardBG">
                  <div className="absolute left-[308px] size-[24px] top-[17px]" data-node-id="I74:2711;102:977;128:528" data-name="icon / 24 / help">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Help} />
                  </div>
                </div>
                <div className="-translate-x-1/2 absolute bottom-[18px] content-stretch flex gap-[18px] items-center left-[calc(50%+0.5px)] overflow-clip" data-node-id="I74:2711;102:86" data-name="hStack.spacing(18)">
                  <button className="bg-[#8b8b8b] content-stretch cursor-pointer flex flex-col items-center px-[36px] py-[12px] relative rounded-[60px] shrink-0 w-[144px]" data-node-id="I74:2711;102:82" data-name="button / fixed">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-left text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2711;102:82;22:52">
                      Back
                    </p>
                  </button>
                  <div className="bg-[#29a5a5] content-stretch flex flex-col items-center opacity-20 px-[36px] py-[12px] relative rounded-[60px] shrink-0 w-[144px]" data-node-id="I74:2711;102:84" data-name="button / fixed">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2711;102:84;22:52">
                      Save
                    </p>
                  </div>
                </div>
                <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[18px] items-start left-1/2 overflow-clip top-[calc(50%+5.5px)]" data-node-id="I74:2711;46:290" data-name="vStack.spacing(18)">
                  <div className="h-[44px] relative shrink-0 w-[303px]" data-node-id="I74:2711;102:29" data-name="component / input / active">
                    <div className="absolute bg-[#535353] h-px left-[12px] top-[43px] w-[273px]" data-node-id="I74:2711;102:29;48:546" data-name="fillet" />
                    <div className="[word-break:break-word] absolute bottom-[12px] flex flex-col font-['Helvetica_Neue:Bold'] justify-end leading-[0] left-[12px] not-italic text-[#535353] text-[16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2711;102:29;48:545">
                      <p className="leading-[normal]">employee number</p>
                    </div>
                  </div>
                  <div className="h-[44px] relative shrink-0 w-[303px]" data-node-id="I74:2711;102:72" data-name="component / input / inactive">
                    <div className="absolute bg-[#dedede] h-px left-[12px] top-[43px] w-[273px]" data-node-id="I74:2711;102:72;102:16;48:546" data-name="fillet" />
                    <div className="[word-break:break-word] absolute bottom-[13px] flex flex-col font-['Helvetica_Neue:Regular'] justify-end leading-[0] left-[12px] not-italic text-[#535353] text-[16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2711;102:72;102:16;48:545">
                      <p className="leading-[normal]">Last 4 digits from SSN</p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="I74:2711;102:0" data-name="card / header">
                  <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:2711;102:0;30:303">
                    OrbisPay
                  </p>
                </div>
              </div>
              <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Helvetica_Neue:Regular'] justify-center leading-[0] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[18px] text-center top-[62px] tracking-[-0.3px] w-[294px]" data-node-id="74:2712">
                <p className="leading-[1.2]">Awesome, we found your company, now we need to find you.</p>
              </div>
            </div>
            <div className="absolute inset-[calc(64.16%+0.28px)_-1px_-1px_-1px]" data-node-id="74:2713" data-name="System / Keyboards / iPhone X / Light - Numbers">
              <div className="absolute backdrop-blur-[54.366px] bg-[#d1d5db] inset-0" data-node-id="74:2715" data-name="background" />
              <div className="absolute contents inset-[2.06%_1.6%_26.8%_1.6%]" data-node-id="74:2716" data-name="Keys">
                <div className="absolute inset-[61.86%_13.33%_31.96%_80.27%]" data-node-id="74:2717" data-name="Delete">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDelete} />
                </div>
                <div className="absolute inset-[57.39%_34.4%_26.8%_34.4%]" data-node-id="74:2730" data-name="0">
                  <div className="absolute inset-[0_0_-2.17%_0]">
                    <img alt="" className="block max-w-none size-full" src={img0} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[15.22%_0_19.57%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="74:2732">
                    0
                  </p>
                </div>
                <div className="absolute inset-[38.83%_1.6%_45.02%_67.2%]" data-node-id="74:2733" data-name="9">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="74:2735">
                    WXYZ
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="74:2736">
                    9
                  </p>
                </div>
                <div className="absolute inset-[38.83%_34.4%_45.02%_34.4%]" data-node-id="74:2737" data-name="8">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="74:2739">
                    TUV
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="74:2740">
                    8
                  </p>
                </div>
                <div className="absolute inset-[38.83%_67.2%_45.02%_1.6%]" data-node-id="74:2741" data-name="7">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="74:2743">
                    PQRS
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="74:2744">
                    7
                  </p>
                </div>
                <div className="absolute inset-[20.27%_1.6%_63.57%_67.2%]" data-node-id="74:2745" data-name="6">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="74:2747">
                    MNO
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="74:2748">
                    6
                  </p>
                </div>
                <div className="absolute inset-[20.27%_34.4%_63.57%_34.4%]" data-node-id="74:2749" data-name="5">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="74:2751">
                    JKL
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="74:2752">
                    5
                  </p>
                </div>
                <div className="absolute inset-[20.27%_67.2%_63.57%_1.6%]" data-node-id="74:2753" data-name="4">
                  <div className="absolute inset-[0_0_-2.13%_0]">
                    <img alt="" className="block max-w-none size-full" src={img9} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_11.42%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="74:2755">
                    GHI
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_34%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="74:2756">
                    4
                  </p>
                </div>
                <div className="absolute inset-[2.06%_1.6%_82.13%_67.2%]" data-node-id="74:2757" data-name="3">
                  <div className="absolute inset-[0_0_-2.17%_0]">
                    <img alt="" className="block max-w-none size-full" src={img0} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_10.87%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="74:2759">
                    DEF
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_32.61%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="74:2760">
                    3
                  </p>
                </div>
                <div className="absolute inset-[2.06%_34.4%_82.13%_34.4%]" data-node-id="74:2761" data-name="2">
                  <div className="absolute inset-[0_0_-2.17%_0]">
                    <img alt="" className="block max-w-none size-full" src={img0} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_10.87%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="74:2763">
                    ABC
                  </p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_32.61%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="74:2764">
                    2
                  </p>
                </div>
                <div className="absolute inset-[2.06%_67.2%_82.13%_1.6%]" data-node-id="74:2765" data-name="1">
                  <div className="absolute inset-[0_0_-2.17%_0]">
                    <img alt="" className="block max-w-none size-full" src={img0} />
                  </div>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Text:Bold'] inset-[63.04%_0_10.87%_0] leading-[normal] not-italic text-[10px] text-black text-center tracking-[2px]" data-node-id="74:2767">{` `}</p>
                  <p className="[word-break:break-word] absolute font-['SF_Pro_Display:Regular'] inset-[2.17%_0_32.61%_0] leading-[normal] not-italic text-[25px] text-black text-center tracking-[0.2912px]" data-node-id="74:2768">
                    1
                  </p>
                </div>
              </div>
            </div>
            <ModuleIPhoneFoundation1 className="absolute h-[812px] left-[-1px] overflow-clip rounded-[36px] top-[-1px] w-[375px]" />
          </div>
          <div className="bg-[#f4f4f4] border border-black border-solid h-[812px] overflow-clip relative rounded-[24px] shrink-0 w-[375px]" data-node-id="74:2770" data-name="Saving / AutoSaving.edit">
            <div className="absolute h-[642px] left-[11px] top-[55px] w-[351px]" data-node-id="74:2771" data-name="body">
              <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Helvetica_Neue:Regular'] justify-center leading-[0] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[18px] text-center top-[62px] tracking-[-0.3px] w-[294px]" data-node-id="74:2772">
                <p className="leading-[1.2]">Is this you?</p>
              </div>
              <div className="absolute h-[280px] left-0 rounded-[18px] top-[119px] w-[351px]" data-node-id="74:2773" data-name="card / autoSaving.edit">
                <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="74:2774" data-name="component / cardBG">
                  <div className="absolute left-[308px] size-[24px] top-[17px]" data-node-id="I74:2774;128:528" data-name="icon / 24 / help">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Help1} />
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="74:2778" data-name="card / header">
                  <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:2778;30:303">
                    Mary Jane
                  </p>
                </div>
                <div className="absolute h-[86px] left-[24px] top-[101px] w-[128px]" data-node-id="74:2779" data-name="card / subTitleHighlight.box">
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[12px] items-start left-0 not-italic text-black top-0 tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2779;87:147" data-name="vStack.spacing(12)">
                    <p className="leading-none relative shrink-0 text-[18px]" data-node-id="I74:2779;87:148">
                      Employed by
                    </p>
                    <p className="leading-[0.8] relative shrink-0 text-[36px]" data-node-id="I74:2779;87:149">
                      OrbisPay
                    </p>
                  </div>
                </div>
                <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[6px] items-start leading-none left-[24px] not-italic overflow-clip text-[18px] text-black top-[196px] tracking-[-0.3px] whitespace-nowrap" data-node-id="74:2780" data-name="vStack.spacing(6)">
                  <p className="font-['Helvetica_Neue:Bold'] relative shrink-0" data-node-id="74:2781">
                    Social Security
                  </p>
                  <p className="font-['Helvetica_Neue:Regular'] relative shrink-0" data-node-id="74:2782">
                    *** ** 1234
                  </p>
                </div>
              </div>
              <div className="absolute contents left-[17px] top-[513px]" data-node-id="74:2783">
                <div className="absolute bg-[#29a5a5] bottom-[81px] content-stretch flex flex-col items-center px-[36px] py-[12px] right-[17px] rounded-[60px]" data-node-id="74:2784" data-name="button / flex">
                  <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-center text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2784;41:99">
                    It’s me, create my account
                  </p>
                </div>
                <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[176px] not-italic text-[#8b8b8b] text-[12px] text-center top-[591px] tracking-[-0.3px] whitespace-nowrap" data-node-id="74:2785">
                  Not you?
                </p>
              </div>
              <div className="absolute content-stretch flex gap-[12px] items-start left-[29px] top-[429px]" data-node-id="74:2786" data-name="component / checkboxDialog">
                <div className="relative shrink-0 size-[24px]" data-node-id="I74:2786;87:172" data-name="icon / 24 / checkbox / on">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24CheckboxOn} />
                </div>
                <p className="[word-break:break-word] font-['Helvetica_Neue:Regular'] leading-[0] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.3px] w-[258px]" data-node-id="I74:2786;22:49">
                  <span className="leading-none">{`I agree to the `}</span>
                  <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid font-['Helvetica_Neue:Bold'] leading-none underline">terms of service</span>
                  <span className="leading-none">.</span>
                </p>
              </div>
            </div>
            <ModuleIPhoneFoundation className="absolute h-[812px] left-[-1px] overflow-clip rounded-[36px] top-[-1px] w-[375px]" />
          </div>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute content-stretch flex flex-col items-start leading-[30px] left-[calc(50%-589.5px)] text-[20px] text-right top-[calc(50%-124.5px)] w-[581px]" data-node-id="74:2788">
        <p className="font-['Roboto:Bold'] font-bold relative shrink-0 text-[#2d3648] w-full" data-node-id="74:2789" style={{ fontVariationSettings: '"wdth" 100' }}>
          Zip to narrow dropdown length
        </p>
        <p className="font-['Roboto:Regular'] font-normal relative shrink-0 text-[#868f97] tracking-[-0.28px] w-full" data-node-id="74:2790" style={{ fontVariationSettings: '"wdth" 100' }}>
          We wanted to avoid users having to type the name of the company as —many— did not guess correctly during our user interviews. So it had to be a dropdown with preset names (fuzzy matching was too big an undertaking for Eng. at this point)
        </p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute content-stretch flex flex-col items-start left-[calc(50%+739px)] text-[20px] top-[calc(50%-435.5px)] w-[272px]" data-node-id="74:2791">
        <p className="font-['Roboto:Bold'] font-bold leading-[30px] relative shrink-0 text-[#2d3648] w-full" data-node-id="74:2792" style={{ fontVariationSettings: '"wdth" 100' }}>
          Helping users and Sales
        </p>
        <p className="font-['Roboto:Regular'] font-normal leading-[0] relative shrink-0 text-[#868f97] tracking-[-0.28px] w-full" data-node-id="74:2793" style={{ fontVariationSettings: '"wdth" 100' }}>
          <span className="leading-[30px]">{`Specially in the beginning it was hard to get good leads for our Sales team. It was also likely that a random user downloading the app would `}</span>
          <span className="font-['Roboto:Italic'] italic leading-[30px]" style={{ fontVariationSettings: '"wdth" 100' }}>
            not
          </span>
          <span className="leading-[30px]">{` have their employer registered with us yet. So by having the user supply the email we had a good in to reach out and make a potential deal, and it also allowed us to ping back the user when their employer became available.`}</span>
        </p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute content-stretch flex flex-col items-start left-[calc(50%-589.5px)] text-[20px] text-right top-[calc(50%+621.5px)] w-[581px]" data-node-id="74:2794">
        <p className="font-['Roboto:Bold'] font-bold leading-[30px] relative shrink-0 text-[#2d3648] w-full" data-node-id="74:2795" style={{ fontVariationSettings: '"wdth" 100' }}>
          Privacy-conscious decision
        </p>
        <div className="font-['Roboto:Regular'] font-normal leading-[0] relative shrink-0 text-[#868f97] tracking-[-0.28px] w-full whitespace-pre-wrap" data-node-id="74:2796" style={{ fontVariationSettings: '"wdth" 100' }}>
          <p className="leading-[30px] mb-0">We knew from interviewing, that less than 90% of users knew their employee number. But this was the strongest step in terms of privacy and making sure that the person creating the account was who they claimed they where.</p>
          <p className="leading-[30px] mb-0">​</p>
          <p className="font-['Roboto:Medium'] font-medium leading-[30px] mb-0 text-[#74787d]" style={{ fontVariationSettings: '"wdth" 100' }}>
            This however, was not the only step in protecting the users.
          </p>
          <p className="leading-[30px] mb-0">​</p>
          <p className="mb-0">
            <span className="leading-[30px]">{`To address potential user drop off, we offered help and steps on how the users could find such information via the `}</span>
            <span className="[word-break:break-word] font-['SF_Pro_Display:Regular'] leading-[30px] not-italic">
              <SFSymbol>{`Image(systemName: "questionmark.circle")`}</SFSymbol>
            </span>
            <span className="leading-[30px]">{` top-right.`}</span>
          </p>
          <p>
            <span className="[word-break:break-word] font-['Roboto:Italic'] font-normal italic leading-[30px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              It’s on their pay-slip
            </span>
            <span className="leading-[30px]">.</span>
          </p>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute content-stretch flex flex-col items-start left-[calc(50%+739px)] text-[20px] top-[calc(50%+355.5px)] w-[272px]" data-node-id="74:2797">
        <p className="font-['Roboto:Bold'] font-bold leading-[30px] relative shrink-0 text-[#2d3648] w-full" data-node-id="74:2798" style={{ fontVariationSettings: '"wdth" 100' }}>
          3 steps
        </p>
        <div className="font-['Roboto:Regular'] font-normal leading-[0] relative shrink-0 text-[#868f97] tracking-[-0.28px] w-full" data-node-id="74:2799" style={{ fontVariationSettings: '"wdth" 100' }}>
          <p className="leading-[30px] mb-0 whitespace-pre-wrap">All told, onboarding’s first stage [happy path] had 3 steps:</p>
          <ul className="list-disc mb-0">
            <li className="mb-0 ms-[30px]">
              <span className="leading-[30px]">Find employer</span>
            </li>
            <li className="mb-0 ms-[30px]">
              <span className="leading-[30px]">Find yourself</span>
            </li>
            <li className="ms-[30px]">
              <span className="leading-[30px]">Agree to terms</span>
            </li>
          </ul>
          <p className="leading-[30px] mb-0 whitespace-pre-wrap">​</p>
          <p className="leading-[30px] whitespace-pre-wrap">Leveraging the data we processed from the employer side, we could onboard users with very little extra input.</p>
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#f4f4f4] border-b border-black border-l border-r border-solid h-[355px] left-[calc(50%-700.5px)] rounded-bl-[24px] rounded-br-[24px] top-[calc(50%-541px)] w-[375px]" data-node-id="74:2800" data-name="Login">
        <div className="absolute bottom-[-1px] h-[355px] left-[-1px] overflow-clip w-[375px]" data-node-id="74:2801">
          <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[607.495px] left-1/2 top-[calc(50%-228.5px)] w-[351px]" data-node-id="74:2802" data-name="vStack.spacing(78)">
            <div className="absolute h-[74.495px] left-[105.5px] top-0 w-[140px]" data-node-id="74:2803" data-name="icon / big / logo">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBigLogo} />
            </div>
            <div className="absolute h-[270px] left-0 overflow-clip rounded-[18px] top-[128.5px] w-[351px]" data-node-id="74:2804" data-name="card / login">
              <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2804;102:1077" data-name="component / cardBG" />
              <div className="absolute content-stretch flex flex-col items-center left-0 overflow-clip top-0" data-node-id="I74:2804;91:671" data-name="vStack.spacing(24)">
                <CardHeader className="content-stretch flex flex-col items-start px-[24px] py-[30px] relative shrink-0 w-[351px]" />
                <div className="h-[44px] relative shrink-0 w-[303px]" data-node-id="I74:2804;255:2727" data-name="component / input / inactive">
                  <div className="absolute bg-[#dedede] h-px left-[12px] top-[43px] w-[273px]" data-node-id="I74:2804;255:2727;102:16;48:546" data-name="fillet" />
                  <div className="[word-break:break-word] absolute bottom-[12px] flex flex-col font-['Helvetica_Neue:Regular'] justify-end leading-[0] left-[12px] not-italic text-[#535353] text-[16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2804;255:2727;102:16;48:545">
                    <p className="leading-[normal]">email</p>
                  </div>
                </div>
                <div className="h-[44px] relative shrink-0 w-[303px]" data-node-id="I74:2804;255:3027" data-name="component / input / inactive">
                  <div className="absolute bg-[#dedede] h-px left-[12px] top-[43px] w-[273px]" data-node-id="I74:2804;255:3027;102:16;48:546" data-name="fillet" />
                  <div className="[word-break:break-word] absolute bottom-[12px] flex flex-col font-['Helvetica_Neue:Regular'] justify-end leading-[0] left-[12px] not-italic text-[#535353] text-[16px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2804;255:3027;102:16;48:545">
                    <p className="leading-[normal]">password</p>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-[18px] right-[24px] size-[48px]" data-node-id="I74:2804;127:1" data-name="button / oval">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgButtonOval1} />
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute bottom-[45px] font-['Helvetica_Neue:Bold'] leading-[normal] left-[74px] not-italic text-[#8b8b8b] text-[12px] text-center tracking-[-0.3px] translate-y-full whitespace-nowrap" data-node-id="I74:2804;127:70">
                Forgot password?
              </p>
            </div>
            <div className="absolute content-stretch flex flex-col gap-[24px] items-center left-[28.5px] top-[452.5px]" data-node-id="74:2805" data-name="vStack.spacing(18)">
              <div className="[word-break:break-word] flex flex-col font-['Helvetica_Neue:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#8b8b8b] text-[18px] text-center tracking-[-0.3px] w-[294px]" data-node-id="74:2806">
                <p className="leading-[1.2]">Creating an account is free and you can keep the Orbis between jobs.</p>
              </div>
              <div className="bg-[#29a5a5] content-stretch flex flex-col items-center px-[36px] py-[12px] relative rounded-[60px] shrink-0" data-node-id="74:2807" data-name="button / flex">
                <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-center text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2807;41:99">
                  Create new account
                </p>
              </div>
              <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[#8b8b8b] text-[12px] text-center tracking-[-0.3px] whitespace-nowrap" data-node-id="74:2808">
                Help
              </p>
            </div>
          </div>
          <ModuleIPhoneFoundation className="absolute h-[812px] left-0 overflow-clip rounded-[36px] top-[-457px] w-[375px]" />
        </div>
        <div className="absolute h-[160px] left-[-1px] top-0 w-[375px]" data-node-id="74:2810">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgRectangle75} />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-0 left-[calc(50%-419px)] top-[calc(50%-528.5px)] w-[240px]" data-node-id="74:2811">
        <div className="absolute inset-[-7.36px_-0.42%_-7.36px_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine14} />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute left-[calc(50%+152px)] size-[14px] top-[calc(50%-21.5px)]" data-node-id="74:2812">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse9} />
      </div>
    </div>
  );
}