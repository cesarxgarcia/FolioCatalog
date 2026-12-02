const imgIcon38SavingsOff = "https://www.figma.com/api/mcp/asset/7004056c-f021-4df4-a9f6-7910a1c4f9de.svg";
const imgComponentSliderCap = "https://www.figma.com/api/mcp/asset/8dbd6e78-0b34-4bee-8211-f7b239d1ce9f.svg";
const imgComponentProgressBar = "https://www.figma.com/api/mcp/asset/1eed064b-145c-4510-97a0-8d4b62560879.svg";
const imgBattery = "https://www.figma.com/api/mcp/asset/c3b17992-c1bc-4d5b-a8e3-62f26256be95.svg";
const imgWifi = "https://www.figma.com/api/mcp/asset/a9d5399a-3a5e-45d6-902f-4364e0501214.svg";
const imgCellularConnection = "https://www.figma.com/api/mcp/asset/04828fd0-a9eb-40e6-9ef4-cfd2fea438b4.svg";
const imgComponentsSliderCap = "https://www.figma.com/api/mcp/asset/7bc968ca-8c5c-4d8d-9a3d-41cb3abee840.svg";
const imgButtonOval = "https://www.figma.com/api/mcp/asset/933d5db1-5f13-4584-8f75-03e858a34a15.svg";
const imgIcon24CheckboxOff = "https://www.figma.com/api/mcp/asset/c58f59c7-eb88-439e-90fa-c08ac4b41e18.svg";
const imgBg = "https://www.figma.com/api/mcp/asset/f6914000-7811-404c-a072-f68ed1b39717.svg";
const imgIcon38UserProfileOff = "https://www.figma.com/api/mcp/asset/64f8baca-2eaf-40cb-b184-9e42fda0997c.svg";
const imgIcon38AdvanceOn = "https://www.figma.com/api/mcp/asset/8fb897fc-0b8f-4ea5-b192-697bbf8669e0.svg";
const imgComponentSliderCap1 = "https://www.figma.com/api/mcp/asset/771278fe-ebdf-4265-aa2d-07bf5c474b29.svg";
const imgIcon24CheckboxOn = "https://www.figma.com/api/mcp/asset/4a37f033-887c-47a8-bc71-3804a0064703.svg";
const imgIcon24XDismiss = "https://www.figma.com/api/mcp/asset/e573f0b8-b25b-4472-b697-5097e1e039a9.svg";

function Icon38SavingsOff({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[38px]"} data-node-id="1:103" data-name="icon / 38 / savings / off">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon38SavingsOff} />
    </div>
  );
}

function ComponentSliderCap({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[40px]"} data-node-id="1:145" data-name="component / slider / cap">
      <div className="absolute inset-[-52.5%_-60%_-67.5%_-60%]">
        <img alt="" className="block max-w-none size-full" src={imgComponentSliderCap} />
      </div>
    </div>
  );
}

function ComponentProgressBar({ className }: { className?: string }) {
  return (
    <div className={className || "h-[78px] relative w-[306px]"} data-node-id="1:51" data-name="component / progressBar">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponentProgressBar} />
    </div>
  );
}

function ComponentCardBg({ className }: { className?: string }) {
  return <div className={className || "bg-white border border-[#f0f0f0] border-solid h-[102px] overflow-clip relative rounded-[18px] w-[351px]"} data-node-id="1:17" data-name="component / cardBG" />;
}

function ModuleIPhoneFoundation({ className }: { className?: string }) {
  return (
    <div className={className || "h-[812px] overflow-clip relative rounded-[36px] w-[375px]"} data-node-id="1:33" data-name="module / iPhone foundation">
      <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="1:34" data-name="Home Indicator" />
      <div className="absolute bg-[#f4f4f4] h-[44px] left-0 top-0 w-[375px]" data-node-id="1:35" data-name="top BG" />
      <div className="absolute h-[44px] left-0 top-0 w-[375px]" data-node-id="1:36" data-name="top indicators">
        <div className="absolute h-[11.333px] right-[14.67px] top-[17.33px] w-[24.328px]" data-node-id="1:37" data-name="Battery">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBattery} />
        </div>
        <div className="absolute h-[10.966px] right-[44.03px] top-[17.33px] w-[15.272px]" data-node-id="1:41" data-name="Wifi">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
        </div>
        <div className="absolute h-[10.667px] right-[64.33px] top-[17.67px] w-[17px]" data-node-id="1:45" data-name="Cellular Connection">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
        </div>
        <p className="-translate-x-1/2 [word-break:break-word] absolute font-['SF_Pro_Text:Semibold'] leading-[normal] left-[48px] not-italic text-[15px] text-black text-center top-[14.33px] tracking-[-0.3px] w-[54px]" data-node-id="1:50">
          9:41
        </p>
      </div>
    </div>
  );
}

function CardSubTitleHighlightBox({ className }: { className?: string }) {
  return (
    <div className={className || "h-[59px] relative w-[128px]"} data-node-id="1:86" data-name="card / subTitleHighlight.box">
      <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[12px] items-start left-0 not-italic text-black top-0 whitespace-nowrap" data-node-id="1:87" data-name="vStack.spacing(12)">
        <p className="leading-none relative shrink-0 text-[18px] tracking-[-0.3px]" data-node-id="1:88">
          Total due
        </p>
        <p className="leading-[0.8] relative shrink-0 text-[36px] tracking-[1px]" data-node-id="1:89">
          $240
        </p>
      </div>
    </div>
  );
}

export default function Component11Advancing() {
  return (
    <div className="bg-white relative size-full" data-node-id="74:2997" data-name="11 advancing">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#f7f7f7] border border-[rgba(0,0,0,0.08)] border-solid h-[988px] left-1/2 overflow-clip rounded-[32px] shadow-[0px_2px_24px_0px_rgba(0,0,0,0.08)] top-[calc(50%+66px)] w-[1728px]" data-node-id="74:2998">
        <div className="absolute bg-[#f4f4f4] border border-black border-solid h-[812px] left-[87px] overflow-clip rounded-[24px] top-[87px] w-[375px]" data-node-id="74:2999" data-name="Advance">
          <div className="absolute h-[642px] left-[11px] top-[55px] w-[351px]" data-node-id="74:3000" data-name="body.box">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-center left-1/2 top-[calc(50%+193.5px)]" data-node-id="74:3001" data-name="vStack.spacing(12)">
              <div className="h-[256px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:3002" data-name="card / currentPayCycle">
                <ComponentCardBg className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" />
                <div className="[word-break:break-word] absolute content-stretch flex gap-[4px] items-center leading-none left-[24px] not-italic overflow-clip text-[18px] text-black top-[196px] tracking-[-0.3px] whitespace-nowrap" data-node-id="74:3004" data-name="hStack.spacing(4)">
                  <p className="font-['Helvetica_Neue:Regular'] relative shrink-0" data-node-id="74:3005">
                    Worked:
                  </p>
                  <p className="font-['Helvetica_Neue:Bold'] relative shrink-0" data-node-id="74:3006">
                    23 days
                  </p>
                </div>
                <div className="absolute h-[78px] left-[23px] overflow-clip rounded-[12px] top-[106px] w-[306px]" data-node-id="74:3007" data-name="component / progressBar.mask">
                  <ComponentProgressBar className="absolute h-[78px] left-0 top-0 w-[200px]" />
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="74:3009" data-name="card / header">
                  <div className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3009;30:303">
                    <p className="leading-[0.8] mb-0">Current</p>
                    <p className="leading-[0.8]">pay cycle</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="74:3010" data-name="card / infoStack">
                <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[113px]" data-node-id="I74:3010;90:14" data-name="card / smallInfo">
                  <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3010;90:14;102:880" data-name="component / cardBG" />
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[6px] items-start leading-none left-[15px] not-italic overflow-clip text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3010;90:14;90:0" data-name="vStack.spacing(6)">
                    <p className="font-['Helvetica_Neue:Bold'] relative shrink-0" data-node-id="I74:3010;90:14;30:10">
                      Earned
                    </p>
                    <p className="font-['Helvetica_Neue:Regular'] relative shrink-0" data-node-id="I74:3010;90:14;30:11">
                      $480
                    </p>
                  </div>
                </div>
                <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[113px]" data-node-id="I74:3010;90:10" data-name="card / smallInfo">
                  <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3010;90:10;102:880" data-name="component / cardBG" />
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[6px] items-start leading-none left-[15px] not-italic overflow-clip text-[18px] top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3010;90:10;90:0" data-name="vStack.spacing(6)">
                    <p className="relative shrink-0 text-black" data-node-id="I74:3010;90:10;30:10">
                      Available
                    </p>
                    <p className="relative shrink-0 text-[#29a5a5]" data-node-id="I74:3010;90:10;30:11">
                      —
                    </p>
                  </div>
                </div>
                <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[113px]" data-node-id="I74:3010;90:2" data-name="card / smallInfo">
                  <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3010;90:2;102:880" data-name="component / cardBG" />
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[6px] items-start leading-none left-[15px] not-italic overflow-clip text-[18px] top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3010;90:2;90:0" data-name="vStack.spacing(6)">
                    <p className="relative shrink-0 text-black" data-node-id="I74:3010;90:2;30:10">
                      Total due
                    </p>
                    <p className="relative shrink-0 text-[#29a5a5]" data-node-id="I74:3010;90:2;30:11">
                      $241
                    </p>
                  </div>
                </div>
              </div>
              <div className="h-[266px] relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:3011" data-name="card / sliderSelectAmount">
                <ComponentCardBg className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" />
                <div className="absolute content-stretch flex flex-col items-center left-0 overflow-clip top-[89px]" data-node-id="74:3013" data-name="vStack.spacing(0)">
                  <div className="content-stretch flex flex-col items-start px-[24px] relative shrink-0 w-[351px]" data-node-id="74:3014" data-name="card / header.sub">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[1px] w-[303px]" data-node-id="I74:3014;30:303">
                      $240
                    </p>
                  </div>
                  <div className="h-[64px] relative shrink-0 w-[351px]" data-node-id="74:3015" data-name="box.padding()">
                    <div className="-translate-y-1/2 absolute h-[24px] left-[23px] pointer-events-none rounded-[12px] top-1/2 w-[304px]" data-node-id="74:3016" data-name="BG">
                      <div aria-hidden className="absolute bg-[#f0f0f0] inset-0 rounded-[12px]" />
                      <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_3px_6px_0px_rgba(0,0,0,0.12)]" />
                    </div>
                    <div className="-translate-y-1/2 absolute bg-[#5cd6d6] h-[24px] left-[23px] right-[24px] rounded-[12px] top-1/2" data-node-id="74:3017" data-name="progress" />
                    <div className="absolute inset-[18.75%_5.13%_18.75%_83.48%]" data-node-id="74:3018" data-name="components / slider / cap">
                      <div className="absolute inset-[-52.5%_-60%_-67.5%_-60%]">
                        <img alt="" className="block max-w-none size-full" src={imgComponentsSliderCap} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start px-[24px] relative shrink-0 w-[351px]" data-node-id="74:3019" data-name="card / header.aux">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Regular'] leading-none not-italic relative shrink-0 text-[18px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3019;30:303">
                      This advance costs $1
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="74:3020" data-name="card / header">
                  <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3020;30:303">
                    Get Advance
                  </p>
                </div>
                <div className="absolute bottom-[18px] flex items-center justify-center right-[24px] size-[48px]" data-node-id="74:3021">
                  <div className="flex-none rotate-90">
                    <div className="relative size-[48px]" data-name="button / oval">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgButtonOval} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-[369px] opacity-20 relative shrink-0 w-[351px]" data-node-id="74:3023" data-name="card / confirmationDialogue">
                <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3023;102:422" data-name="component / cardBG" />
                <div className="-translate-x-1/2 absolute bottom-[18px] content-stretch flex gap-[18px] items-center left-[calc(50%+0.5px)]" data-node-id="I74:3023;22:50" data-name="hStack.spacing(18)">
                  <div className="bg-[#c6c6c6] content-stretch flex flex-col items-center px-[36px] py-[12px] relative rounded-[60px] shrink-0 w-[144px]" data-node-id="I74:3023;87:191" data-name="button / fixed">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3023;87:191;22:52">
                      Dismiss
                    </p>
                  </div>
                  <div className="bg-[#29a5a5] content-stretch flex flex-col items-center opacity-20 px-[36px] py-[12px] relative rounded-[60px] shrink-0 w-[144px]" data-node-id="I74:3023;87:185" data-name="button / fixed">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3023;87:185;22:52">
                      Confirm
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[24px] top-[118px]" data-node-id="I74:3023;87:201" data-name="vStack.spacing(24)">
                  <div className="content-stretch flex items-center relative shrink-0" data-node-id="I74:3023;87:150" data-name="hStack.spacing(0)">
                    <div className="h-[59px] relative shrink-0 w-[128px]" data-node-id="I74:3023;87:152" data-name="card / subTitleHighlight.box">
                      <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[12px] items-start left-0 not-italic text-black top-0 whitespace-nowrap" data-node-id="I74:3023;87:152;87:147" data-name="vStack.spacing(12)">
                        <p className="leading-none relative shrink-0 text-[18px] tracking-[-0.3px]" data-node-id="I74:3023;87:152;87:148">
                          Advance
                        </p>
                        <p className="leading-[0.8] relative shrink-0 text-[36px] tracking-[1px]" data-node-id="I74:3023;87:152;87:149">
                          $99
                        </p>
                      </div>
                    </div>
                    <CardSubTitleHighlightBox className="h-[59px] relative shrink-0 w-[128px]" />
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0" data-node-id="I74:3023;87:193" data-name="component / checkboxDialog">
                    <div className="relative shrink-0 size-[24px]" data-node-id="I74:3023;87:193;87:172" data-name="icon / 24 / checkbox / off">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24CheckboxOff} />
                    </div>
                    <div className="[word-break:break-word] font-['Helvetica_Neue:Regular'] leading-[0] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3023;87:193;22:49">
                      <p className="leading-none mb-0">I agree to advance this amount</p>
                      <p className="leading-none">from my upcoming paycheque.</p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="I74:3023;87:138" data-name="card / header">
                  <div className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3023;87:138;30:303">
                    <p className="leading-[0.8] mb-0">Please confirm</p>
                    <p className="leading-[0.8]">transaction</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute drop-shadow-[0px_-6px_18px_rgba(0,0,0,0.06)] h-[96px] left-[-1px] top-[715px] w-[375px]" data-node-id="74:3024" data-name="module / footer / advance">
            <div className="absolute bottom-0 h-[96px] left-0 right-0" data-node-id="I74:3024;1:2714" data-name="BG">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBg} />
            </div>
            <div className="absolute h-[96px] left-[246px] top-0 w-[117px]" data-node-id="I74:3024;1:2715" data-name="navbar / tab">
              <div className="absolute left-[40px] size-[38px] top-[10px]" data-node-id="I74:3024;1:2715;85:35" data-name="icon / 38 / userProfile / off">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon38UserProfileOff} />
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3024;1:2715;30:51">
                Account
              </p>
            </div>
            <div className="absolute h-[96px] left-[129px] top-0 w-[117px]" data-node-id="I74:3024;1:2716" data-name="navbar / tab">
              <Icon38SavingsOff className="absolute left-[40px] size-[38px] top-[10px]" />
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3024;1:2716;30:51">
                Savings
              </p>
            </div>
            <div className="absolute h-[96px] left-[12px] top-0 w-[117px]" data-node-id="I74:3024;1:2717" data-name="navbar / tab">
              <div className="absolute left-[40px] size-[38px] top-[10px]" data-node-id="I74:3024;1:2717;85:35" data-name="icon / 38 / advance / on">
                <div className="absolute inset-[-30.04%_-17.54%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon38AdvanceOn} />
                </div>
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#535353] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3024;1:2717;30:51">
                Advance
              </p>
              <div className="absolute bg-[#5cd6d6] h-[2px] left-0 top-0 w-[117px]" data-node-id="I74:3024;1:2717;85:40" data-name="activeBar" />
            </div>
          </div>
          <ModuleIPhoneFoundation className="absolute h-[812px] left-[-1px] overflow-clip rounded-[36px] top-[-1px] w-[375px]" />
        </div>
        <div className="absolute bg-[#f4f4f4] border border-black border-solid h-[812px] left-[494px] overflow-clip rounded-[24px] top-[87px] w-[375px]" data-node-id="74:3026" data-name="Advance">
          <div className="absolute h-[642px] left-[11px] top-[55px] w-[351px]" data-node-id="74:3027" data-name="body.box">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-center left-1/2 top-[calc(50%-193.5px)]" data-node-id="74:3028" data-name="vStack.spacing(12)">
              <div className="h-[256px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:3029" data-name="card / currentPayCycle">
                <ComponentCardBg className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" />
                <div className="[word-break:break-word] absolute content-stretch flex gap-[4px] items-center leading-none left-[24px] not-italic overflow-clip text-[18px] text-black top-[196px] tracking-[-0.3px] whitespace-nowrap" data-node-id="74:3031" data-name="hStack.spacing(4)">
                  <p className="font-['Helvetica_Neue:Regular'] relative shrink-0" data-node-id="74:3032">
                    Worked:
                  </p>
                  <p className="font-['Helvetica_Neue:Bold'] relative shrink-0" data-node-id="74:3033">
                    23 days
                  </p>
                </div>
                <div className="absolute h-[78px] left-[23px] overflow-clip rounded-[12px] top-[106px] w-[306px]" data-node-id="74:3034" data-name="component / progressBar.mask">
                  <ComponentProgressBar className="absolute h-[78px] left-0 top-0 w-[200px]" />
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="74:3036" data-name="card / header">
                  <div className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3036;30:303">
                    <p className="leading-[0.8] mb-0">Current</p>
                    <p className="leading-[0.8]">pay cycle</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="74:3037" data-name="card / infoStack">
                <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[113px]" data-node-id="I74:3037;90:14" data-name="card / smallInfo">
                  <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3037;90:14;102:880" data-name="component / cardBG" />
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[6px] items-start leading-none left-[15px] not-italic overflow-clip text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3037;90:14;90:0" data-name="vStack.spacing(6)">
                    <p className="font-['Helvetica_Neue:Bold'] relative shrink-0" data-node-id="I74:3037;90:14;30:10">
                      Earned
                    </p>
                    <p className="font-['Helvetica_Neue:Regular'] relative shrink-0" data-node-id="I74:3037;90:14;30:11">
                      $480
                    </p>
                  </div>
                </div>
                <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[113px]" data-node-id="I74:3037;90:10" data-name="card / smallInfo">
                  <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3037;90:10;102:880" data-name="component / cardBG" />
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[6px] items-start leading-none left-[15px] not-italic overflow-clip text-[18px] top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3037;90:10;90:0" data-name="vStack.spacing(6)">
                    <p className="relative shrink-0 text-black" data-node-id="I74:3037;90:10;30:10">
                      Available
                    </p>
                    <p className="relative shrink-0 text-[#29a5a5]" data-node-id="I74:3037;90:10;30:11">
                      —
                    </p>
                  </div>
                </div>
                <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[113px]" data-node-id="I74:3037;90:2" data-name="card / smallInfo">
                  <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3037;90:2;102:880" data-name="component / cardBG" />
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[6px] items-start leading-none left-[15px] not-italic overflow-clip text-[18px] top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3037;90:2;90:0" data-name="vStack.spacing(6)">
                    <p className="relative shrink-0 text-black" data-node-id="I74:3037;90:2;30:10">
                      Total due
                    </p>
                    <p className="relative shrink-0 text-[#29a5a5]" data-node-id="I74:3037;90:2;30:11">
                      $240
                    </p>
                  </div>
                </div>
              </div>
              <div className="h-[266px] relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:3038" data-name="card / sliderSelectAmount">
                <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3038;102:641" data-name="component / cardBG" />
                <div className="absolute content-stretch flex flex-col items-center left-0 overflow-clip top-[89px]" data-node-id="I74:3038;86:94" data-name="vStack.spacing(0)">
                  <div className="content-stretch flex flex-col items-start px-[24px] relative shrink-0 w-[351px]" data-node-id="I74:3038;86:89" data-name="card / header.sub">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[1px] w-[303px]" data-node-id="I74:3038;86:89;30:303">
                      $240
                    </p>
                  </div>
                  <div className="h-[64px] relative shrink-0 w-[351px]" data-node-id="I74:3038;86:91" data-name="box.padding()">
                    <div className="absolute h-[40px] left-[17px] top-[12px] w-[316px]" data-node-id="I74:3038;86:46" data-name="component / slider / full">
                      <div className="-translate-y-1/2 absolute h-[24px] left-[6px] pointer-events-none rounded-[12px] top-1/2 w-[304px]" data-node-id="I74:3038;86:46;22:36" data-name="BG">
                        <div aria-hidden className="absolute bg-[#f0f0f0] inset-0 rounded-[12px]" />
                        <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_3px_6px_0px_rgba(0,0,0,0.12)]" />
                      </div>
                      <div className="-translate-y-1/2 absolute bg-[#5cd6d6] h-[24px] left-[6px] right-[6px] rounded-[12px] top-1/2" data-node-id="I74:3038;86:46;22:37" data-name="progress" />
                      <div className="-translate-y-1/2 absolute right-0 size-[40px] top-1/2" data-node-id="I74:3038;86:46;86:43" data-name="component / slider / cap">
                        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponentSliderCap1} />
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start px-[24px] relative shrink-0 w-[351px]" data-node-id="I74:3038;86:95" data-name="card / header.aux">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Regular'] leading-none not-italic relative shrink-0 text-[18px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3038;86:95;30:303">
                      This advance costs $1
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="I74:3038;86:87" data-name="card / header">
                  <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3038;86:87;30:303">
                    Get Advance
                  </p>
                </div>
              </div>
              <div className="h-[369px] relative shrink-0 w-[351px]" data-node-id="74:3039" data-name="card / confirmationDialogue">
                <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3039;102:422" data-name="component / cardBG" />
                <div className="-translate-x-1/2 absolute bottom-[18px] content-stretch flex gap-[18px] items-center left-[calc(50%+0.5px)]" data-node-id="I74:3039;22:50" data-name="hStack.spacing(18)">
                  <div className="bg-[#c6c6c6] content-stretch flex flex-col items-center px-[36px] py-[12px] relative rounded-[60px] shrink-0 w-[144px]" data-node-id="I74:3039;87:191" data-name="button / fixed">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3039;87:191;22:52">
                      Dismiss
                    </p>
                  </div>
                  <div className="bg-[#29a5a5] content-stretch flex flex-col items-center px-[36px] py-[12px] relative rounded-[60px] shrink-0 w-[144px]" data-node-id="I74:3039;87:185" data-name="button / fixed">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3039;87:185;22:52">
                      Confirm
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[24px] top-[118px]" data-node-id="I74:3039;87:201" data-name="vStack.spacing(24)">
                  <div className="content-stretch flex items-center relative shrink-0" data-node-id="I74:3039;87:150" data-name="hStack.spacing(0)">
                    <div className="h-[59px] relative shrink-0 w-[128px]" data-node-id="I74:3039;87:152" data-name="card / subTitleHighlight.box">
                      <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[12px] items-start left-0 not-italic text-black top-0 whitespace-nowrap" data-node-id="I74:3039;87:152;87:147" data-name="vStack.spacing(12)">
                        <p className="leading-none relative shrink-0 text-[18px] tracking-[-0.3px]" data-node-id="I74:3039;87:152;87:148">
                          Advance
                        </p>
                        <p className="leading-[0.8] relative shrink-0 text-[36px] tracking-[1px]" data-node-id="I74:3039;87:152;87:149">
                          $240
                        </p>
                      </div>
                    </div>
                    <div className="h-[59px] relative shrink-0 w-[128px]" data-node-id="I74:3039;87:170" data-name="card / subTitleHighlight.box">
                      <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[12px] items-start left-0 not-italic text-black top-0 whitespace-nowrap" data-node-id="I74:3039;87:170;87:147" data-name="vStack.spacing(12)">
                        <p className="leading-none relative shrink-0 text-[18px] tracking-[-0.3px]" data-node-id="I74:3039;87:170;87:148">
                          Total due
                        </p>
                        <p className="leading-[0.8] relative shrink-0 text-[36px] tracking-[1px]" data-node-id="I74:3039;87:170;87:149">
                          $241
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0" data-node-id="I74:3039;87:193" data-name="component / checkboxDialog">
                    <div className="relative shrink-0 size-[24px]" data-node-id="I74:3039;87:193;87:172" data-name="icon / 24 / checkbox / on">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24CheckboxOn} />
                    </div>
                    <div className="[word-break:break-word] font-['Helvetica_Neue:Regular'] leading-[0] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3039;87:193;22:49">
                      <p className="leading-none mb-0">I agree to advance this amount from</p>
                      <p className="leading-none">my upcoming paycheque, for $1 fee.</p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="I74:3039;87:138" data-name="card / header">
                  <div className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3039;87:138;30:303">
                    <p className="leading-[0.8] mb-0">Please confirm</p>
                    <p className="leading-[0.8]">transaction</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute drop-shadow-[0px_-6px_18px_rgba(0,0,0,0.06)] h-[96px] left-[-1px] top-[715px] w-[375px]" data-node-id="74:3040" data-name="module / footer / advance">
            <div className="absolute bottom-0 h-[96px] left-0 right-0" data-node-id="I74:3040;1:2714" data-name="BG">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBg} />
            </div>
            <div className="absolute h-[96px] left-[246px] top-0 w-[117px]" data-node-id="I74:3040;1:2715" data-name="navbar / tab">
              <div className="absolute left-[40px] size-[38px] top-[10px]" data-node-id="I74:3040;1:2715;85:35" data-name="icon / 38 / userProfile / off">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon38UserProfileOff} />
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3040;1:2715;30:51">
                Account
              </p>
            </div>
            <div className="absolute h-[96px] left-[129px] top-0 w-[117px]" data-node-id="I74:3040;1:2716" data-name="navbar / tab">
              <Icon38SavingsOff className="absolute left-[40px] size-[38px] top-[10px]" />
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3040;1:2716;30:51">
                Savings
              </p>
            </div>
            <div className="absolute h-[96px] left-[12px] top-0 w-[117px]" data-node-id="I74:3040;1:2717" data-name="navbar / tab">
              <div className="absolute left-[40px] size-[38px] top-[10px]" data-node-id="I74:3040;1:2717;85:35" data-name="icon / 38 / advance / on">
                <div className="absolute inset-[-30.04%_-17.54%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon38AdvanceOn} />
                </div>
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#535353] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3040;1:2717;30:51">
                Advance
              </p>
              <div className="absolute bg-[#5cd6d6] h-[2px] left-0 top-0 w-[117px]" data-node-id="I74:3040;1:2717;85:40" data-name="activeBar" />
            </div>
          </div>
          <ModuleIPhoneFoundation className="absolute h-[812px] left-[-1px] overflow-clip rounded-[36px] top-[-1px] w-[375px]" />
        </div>
        <div className="absolute bg-[#f4f4f4] border border-black border-solid h-[812px] left-[901px] overflow-clip rounded-[24px] top-[87px] w-[375px]" data-node-id="74:3042" data-name="Advance">
          <div className="absolute h-[642px] left-[11px] top-[55px] w-[351px]" data-node-id="74:3043" data-name="body.box">
            <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[12px] items-center left-1/2 top-[calc(50%-193.5px)]" data-node-id="74:3044" data-name="vStack.spacing(12)">
              <div className="h-[256px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:3045" data-name="card / currentPayCycle">
                <ComponentCardBg className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" />
                <div className="[word-break:break-word] absolute content-stretch flex gap-[4px] items-center leading-none left-[24px] not-italic overflow-clip text-[18px] text-black top-[196px] tracking-[-0.3px] whitespace-nowrap" data-node-id="74:3047" data-name="hStack.spacing(4)">
                  <p className="font-['Helvetica_Neue:Regular'] relative shrink-0" data-node-id="74:3048">
                    Worked:
                  </p>
                  <p className="font-['Helvetica_Neue:Bold'] relative shrink-0" data-node-id="74:3049">
                    23 days
                  </p>
                </div>
                <div className="absolute h-[78px] left-[23px] overflow-clip rounded-[12px] top-[106px] w-[306px]" data-node-id="74:3050" data-name="component / progressBar.mask">
                  <ComponentProgressBar className="absolute h-[78px] left-0 top-0 w-[200px]" />
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="74:3052" data-name="card / header">
                  <div className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3052;30:303">
                    <p className="leading-[0.8] mb-0">Current</p>
                    <p className="leading-[0.8]">pay cycle</p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="74:3053" data-name="card / infoStack">
                <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[113px]" data-node-id="I74:3053;90:14" data-name="card / smallInfo">
                  <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3053;90:14;102:880" data-name="component / cardBG" />
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[6px] items-start leading-none left-[15px] not-italic overflow-clip text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3053;90:14;90:0" data-name="vStack.spacing(6)">
                    <p className="font-['Helvetica_Neue:Bold'] relative shrink-0" data-node-id="I74:3053;90:14;30:10">
                      Earned
                    </p>
                    <p className="font-['Helvetica_Neue:Regular'] relative shrink-0" data-node-id="I74:3053;90:14;30:11">
                      $480
                    </p>
                  </div>
                </div>
                <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[113px]" data-node-id="I74:3053;90:10" data-name="card / smallInfo">
                  <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3053;90:10;102:880" data-name="component / cardBG" />
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[6px] items-start leading-none left-[15px] not-italic overflow-clip text-[18px] top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3053;90:10;90:0" data-name="vStack.spacing(6)">
                    <p className="relative shrink-0 text-black" data-node-id="I74:3053;90:10;30:10">
                      Available
                    </p>
                    <p className="relative shrink-0 text-[#29a5a5]" data-node-id="I74:3053;90:10;30:11">
                      —
                    </p>
                  </div>
                </div>
                <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[113px]" data-node-id="I74:3053;90:2" data-name="card / smallInfo">
                  <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3053;90:2;102:880" data-name="component / cardBG" />
                  <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[6px] items-start leading-none left-[15px] not-italic overflow-clip text-[18px] top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3053;90:2;90:0" data-name="vStack.spacing(6)">
                    <p className="relative shrink-0 text-black" data-node-id="I74:3053;90:2;30:10">
                      Total due
                    </p>
                    <p className="relative shrink-0 text-[#29a5a5]" data-node-id="I74:3053;90:2;30:11">
                      $240
                    </p>
                  </div>
                </div>
              </div>
              <div className="h-[266px] relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:3054" data-name="card / sliderSelectAmount">
                <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3054;102:641" data-name="component / cardBG" />
                <div className="absolute content-stretch flex flex-col items-center left-0 overflow-clip top-[89px]" data-node-id="I74:3054;86:94" data-name="vStack.spacing(0)">
                  <div className="content-stretch flex flex-col items-start px-[24px] relative shrink-0 w-[351px]" data-node-id="I74:3054;86:89" data-name="card / header.sub">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[1px] w-[303px]" data-node-id="I74:3054;86:89;30:303">
                      $240
                    </p>
                  </div>
                  <div className="h-[64px] relative shrink-0 w-[351px]" data-node-id="I74:3054;86:91" data-name="box.padding()">
                    <div className="absolute h-[40px] left-[17px] top-[12px] w-[316px]" data-node-id="I74:3054;86:46" data-name="component / slider / full">
                      <div className="-translate-y-1/2 absolute h-[24px] left-[6px] pointer-events-none rounded-[12px] top-1/2 w-[304px]" data-node-id="I74:3054;86:46;22:36" data-name="BG">
                        <div aria-hidden className="absolute bg-[#f0f0f0] inset-0 rounded-[12px]" />
                        <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_3px_6px_0px_rgba(0,0,0,0.12)]" />
                      </div>
                      <div className="-translate-y-1/2 absolute bg-[#5cd6d6] h-[24px] left-[6px] right-[6px] rounded-[12px] top-1/2" data-node-id="I74:3054;86:46;22:37" data-name="progress" />
                      <ComponentSliderCap className="-translate-y-1/2 absolute right-0 size-[40px] top-1/2" />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col items-start px-[24px] relative shrink-0 w-[351px]" data-node-id="I74:3054;86:95" data-name="card / header.aux">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Regular'] leading-none not-italic relative shrink-0 text-[18px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3054;86:95;30:303">
                      This advance costs $1
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="I74:3054;86:87" data-name="card / header">
                  <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3054;86:87;30:303">
                    Get Advance
                  </p>
                </div>
              </div>
              <div className="h-[369px] relative shrink-0 w-[351px]" data-node-id="74:3055" data-name="card / confirmationDialogue">
                <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:3055;102:422" data-name="component / cardBG" />
                <div className="-translate-x-1/2 absolute bottom-[18px] content-stretch flex gap-[18px] items-center left-[calc(50%+0.5px)]" data-node-id="I74:3055;22:50" data-name="hStack.spacing(18)">
                  <div className="bg-[#c6c6c6] content-stretch flex flex-col items-center px-[36px] py-[12px] relative rounded-[60px] shrink-0 w-[144px]" data-node-id="I74:3055;87:191" data-name="button / fixed">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3055;87:191;22:52">
                      Dismiss
                    </p>
                  </div>
                  <div className="bg-[#29a5a5] content-stretch flex flex-col items-center px-[36px] py-[12px] relative rounded-[60px] shrink-0 w-[144px]" data-node-id="I74:3055;87:185" data-name="button / fixed">
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3055;87:185;22:52">
                      Confirm
                    </p>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[24px] top-[118px]" data-node-id="I74:3055;87:201" data-name="vStack.spacing(24)">
                  <div className="content-stretch flex items-center relative shrink-0" data-node-id="I74:3055;87:150" data-name="hStack.spacing(0)">
                    <div className="h-[59px] relative shrink-0 w-[128px]" data-node-id="I74:3055;87:152" data-name="card / subTitleHighlight.box">
                      <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[12px] items-start left-0 not-italic text-black top-0 whitespace-nowrap" data-node-id="I74:3055;87:152;87:147" data-name="vStack.spacing(12)">
                        <p className="leading-none relative shrink-0 text-[18px] tracking-[-0.3px]" data-node-id="I74:3055;87:152;87:148">
                          Advance
                        </p>
                        <p className="leading-[0.8] relative shrink-0 text-[36px] tracking-[1px]" data-node-id="I74:3055;87:152;87:149">
                          $240
                        </p>
                      </div>
                    </div>
                    <div className="h-[59px] relative shrink-0 w-[128px]" data-node-id="I74:3055;87:170" data-name="card / subTitleHighlight.box">
                      <div className="[word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[12px] items-start left-0 not-italic text-black top-0 whitespace-nowrap" data-node-id="I74:3055;87:170;87:147" data-name="vStack.spacing(12)">
                        <p className="leading-none relative shrink-0 text-[18px] tracking-[-0.3px]" data-node-id="I74:3055;87:170;87:148">
                          Total due
                        </p>
                        <p className="leading-[0.8] relative shrink-0 text-[36px] tracking-[1px]" data-node-id="I74:3055;87:170;87:149">
                          $241
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0" data-node-id="I74:3055;87:193" data-name="component / checkboxDialog">
                    <div className="relative shrink-0 size-[24px]" data-node-id="I74:3055;87:193;87:172" data-name="icon / 24 / checkbox / on">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24CheckboxOn} />
                    </div>
                    <div className="[word-break:break-word] font-['Helvetica_Neue:Regular'] leading-[0] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3055;87:193;22:49">
                      <p className="leading-none mb-0">I agree to advance this amount</p>
                      <p className="leading-none">from my upcoming paycheque.</p>
                    </div>
                  </div>
                </div>
                <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="I74:3055;87:138" data-name="card / header">
                  <div className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:3055;87:138;30:303">
                    <p className="leading-[0.8] mb-0">Please confirm</p>
                    <p className="leading-[0.8]">transaction</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute drop-shadow-[0px_-6px_18px_rgba(0,0,0,0.06)] h-[96px] left-[-1px] top-[715px] w-[375px]" data-node-id="74:3056" data-name="module / footer / advance">
            <div className="absolute bottom-0 h-[96px] left-0 right-0" data-node-id="I74:3056;1:2714" data-name="BG">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBg} />
            </div>
            <div className="absolute h-[96px] left-[246px] top-0 w-[117px]" data-node-id="I74:3056;1:2715" data-name="navbar / tab">
              <div className="absolute left-[40px] size-[38px] top-[10px]" data-node-id="I74:3056;1:2715;85:35" data-name="icon / 38 / userProfile / off">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon38UserProfileOff} />
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3056;1:2715;30:51">
                Account
              </p>
            </div>
            <div className="absolute h-[96px] left-[129px] top-0 w-[117px]" data-node-id="I74:3056;1:2716" data-name="navbar / tab">
              <Icon38SavingsOff className="absolute left-[40px] size-[38px] top-[10px]" />
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3056;1:2716;30:51">
                Savings
              </p>
            </div>
            <div className="absolute h-[96px] left-[12px] top-0 w-[117px]" data-node-id="I74:3056;1:2717" data-name="navbar / tab">
              <div className="absolute left-[40px] size-[38px] top-[10px]" data-node-id="I74:3056;1:2717;85:35" data-name="icon / 38 / advance / on">
                <div className="absolute inset-[-30.04%_-17.54%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon38AdvanceOn} />
                </div>
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#535353] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3056;1:2717;30:51">
                Advance
              </p>
              <div className="absolute bg-[#5cd6d6] h-[2px] left-0 top-0 w-[117px]" data-node-id="I74:3056;1:2717;85:40" data-name="activeBar" />
            </div>
          </div>
          <div className="absolute h-[812px] left-[-1px] top-[-1px] w-[375px]" data-node-id="74:3057" data-name="popup / fullScreen">
            <div className="absolute h-[812px] left-0 overflow-clip rounded-[36px] top-0 w-[375px]" data-node-id="I74:3057;86:5" data-name="component / frost / fullScreen">
              <div className="absolute backdrop-blur-[4.5px] bg-[rgba(255,255,255,0.94)] inset-0" data-node-id="I74:3057;86:5;41:85" data-name="frost / fullScreen" />
            </div>
            <div className="-translate-x-1/2 [word-break:break-word] absolute content-stretch flex flex-col font-['Helvetica_Neue:Bold'] gap-[30px] items-start left-[calc(50%+0.5px)] not-italic overflow-clip text-black top-[293px]" data-node-id="I74:3057;41:102" data-name="vStack.spacing(30)">
              <p className="leading-[0.8] relative shrink-0 text-[36px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3057;41:87">
                Done.
              </p>
              <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="I74:3057;41:101" data-name="vStack.spacing(6)">
                <p className="leading-[0.8] relative shrink-0 text-[36px] tracking-[1px] whitespace-nowrap" data-node-id="I74:3057;41:100">
                  $240
                </p>
                <p className="leading-none relative shrink-0 text-[18px] tracking-[-0.3px] w-[306px]" data-node-id="I74:3057;41:88">
                  have been transfered to your bank account, and should be available in the next 24h.
                </p>
              </div>
            </div>
            <div className="absolute right-[50px] size-[24px] top-[240px]" data-node-id="I74:3057;86:6" data-name="icon / 24 / x-dismiss">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24XDismiss} />
            </div>
            <div className="absolute bg-[#c6c6c6] bottom-[132px] content-stretch flex flex-col items-center px-[36px] py-[12px] right-[50px] rounded-[60px]" data-node-id="I74:3057;86:7" data-name="button / flex">
              <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[normal] not-italic relative shrink-0 text-[20px] text-center text-white tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:3057;86:7;41:99">
                Cool
              </p>
            </div>
          </div>
          <div className="absolute h-[812px] left-[-1px] overflow-clip top-[-1px] w-[375px]" data-node-id="74:3058" data-name="module / iPhone foundation">
            <div className="-translate-x-1/2 absolute bg-black bottom-[9px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] w-[134px]" data-node-id="I74:3058;30:77" data-name="Home Indicator" />
            <div className="absolute bg-white h-[44px] left-0 top-0 w-[375px]" data-node-id="I74:3058;30:62" data-name="top BG" />
            <div className="absolute h-[44px] left-0 top-0 w-[375px]" data-node-id="I74:3058;90:79" data-name="top indicators">
              <div className="absolute h-[11.333px] right-[14.67px] top-[17.33px] w-[24.328px]" data-node-id="I74:3058;30:63" data-name="Battery">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBattery} />
              </div>
              <div className="absolute h-[10.966px] right-[44.03px] top-[17.33px] w-[15.272px]" data-node-id="I74:3058;30:67" data-name="Wifi">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgWifi} />
              </div>
              <div className="absolute h-[10.667px] right-[64.33px] top-[17.67px] w-[17px]" data-node-id="I74:3058;30:71" data-name="Cellular Connection">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCellularConnection} />
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['SF_Pro_Text:Semibold'] leading-[normal] left-[48px] not-italic text-[15px] text-black text-center top-[14.33px] tracking-[-0.3px] w-[54px]" data-node-id="I74:3058;30:76">
                9:41
              </p>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] absolute font-['Roboto:Light'] font-light leading-[0] left-[1308px] text-[#868f97] text-[42px] top-[403px] tracking-[-1.008px] w-[331px]" data-node-id="74:3059" style={{ fontVariationSettings: '"wdth" 100' }}>
          <p className="mb-0">
            <span className="leading-[60px]">{`Once you’re set up, `}</span>
            <span className="[word-break:break-word] font-['Roboto:Medium'] font-medium leading-[60px]" style={{ fontVariationSettings: '"wdth" 100' }}>{`Slide, Tap, &Done`}</span>
          </p>
          <p className="leading-[60px]">to advance.</p>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Roboto:Bold'] font-bold leading-[normal] left-[calc(50%-760px)] text-[#2d3648] text-[69px] top-[calc(50%-648px)] tracking-[-2.898px] whitespace-nowrap" data-node-id="74:3060" style={{ fontVariationSettings: '"wdth" 100' }}>
        Advancing
      </p>
    </div>
  );
}