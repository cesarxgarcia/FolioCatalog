const imgBattery = "https://www.figma.com/api/mcp/asset/95702f96-5ba8-460a-980d-84b5621981c8.svg";
const imgWifi = "https://www.figma.com/api/mcp/asset/d25ae8ea-bbed-4f76-972a-26451cdd2b11.svg";
const imgCellularConnection = "https://www.figma.com/api/mcp/asset/d9291f3b-cd96-40f1-9a10-3d110be64d5f.svg";
const imgIcon38SavingsOff = "https://www.figma.com/api/mcp/asset/da1481f5-fe93-4905-871e-610207798982.svg";
const imgIcon24StatusDot = "https://www.figma.com/api/mcp/asset/ff7934a6-c351-41e5-99d1-2e45eae6229b.svg";
const imgIcon24Shuffle = "https://www.figma.com/api/mcp/asset/6ff4e72b-37ac-4a2f-b07c-f6879415f165.svg";
const imgButtonOval = "https://www.figma.com/api/mcp/asset/7306f8ed-365b-47f1-945f-7e36d33788e9.svg";
const imgComponentNotificationBadge = "https://www.figma.com/api/mcp/asset/739c7420-b583-42a2-9969-5b5c06790446.svg";
const imgIcon24StatusDot1 = "https://www.figma.com/api/mcp/asset/95fe7c1c-222a-44ed-817c-6f52b5645b46.svg";
const imgBg = "https://www.figma.com/api/mcp/asset/53fed4e9-54b3-4e1d-91ca-f8ca7b761d30.svg";
const imgIcon38UserProfileOn = "https://www.figma.com/api/mcp/asset/810bce24-c965-4fbc-8e17-e13f322fe85b.svg";
const imgComponentNotificationDot = "https://www.figma.com/api/mcp/asset/e8c263c1-b5e9-4c2c-8800-db4ece721e83.svg";
const imgIcon38AdvanceOff = "https://www.figma.com/api/mcp/asset/e618d3d6-a6ac-4dc9-ae9c-4ceb4e4163ab.svg";
const imgIcon24Trash = "https://www.figma.com/api/mcp/asset/253d90b5-9cf6-4ccb-b1b7-0f10108a34eb.svg";
const imgIcon24Phone = "https://www.figma.com/api/mcp/asset/1109c940-0205-4896-9b1b-52d08dae96e0.svg";
const imgComponentNotificationDot1 = "https://www.figma.com/api/mcp/asset/d159e7cf-92fd-4cf0-9d86-cfa292b42c10.svg";
const imgIcon24ExternalLink = "https://www.figma.com/api/mcp/asset/ed8a1e89-77ab-4a25-9c45-803ba00dbff3.svg";
const imgIcon24Email = "https://www.figma.com/api/mcp/asset/847b9a0d-37ee-406f-b8e6-d0af6330eb5b.svg";
const imgIcon24Chat = "https://www.figma.com/api/mcp/asset/3dbe7880-9868-483a-a718-56c2b9e57ca4.svg";
const imgIcon24LogOut = "https://www.figma.com/api/mcp/asset/7e0d7614-c059-432e-a523-baec4bd78c99.svg";
const imgButtonOval1 = "https://www.figma.com/api/mcp/asset/fd79cdef-14d4-4023-8cda-6b06dac8001e.svg";
const imgIcon24StatusDot2 = "https://www.figma.com/api/mcp/asset/9e86e154-82f8-4683-9f6c-aec0d49cb091.svg";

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

function Icon38SavingsOff({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[38px]"} data-node-id="1:103" data-name="icon / 38 / savings / off">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon38SavingsOff} />
    </div>
  );
}

function Icon24StatusDot({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:203" data-name="icon / 24 / statusDot">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24StatusDot} />
    </div>
  );
}

function Icon24Shuffle({ className }: { className?: string }) {
  return (
    <div className={className || "relative size-[24px]"} data-node-id="1:172" data-name="icon / 24 / shuffle">
      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Shuffle} />
    </div>
  );
}

function ComponentMenuLine({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex gap-[16px] items-center overflow-clip py-[8px] relative"} data-node-id="1:168" data-name="component / menuLine">
      <Icon24Shuffle className="relative shrink-0 size-[24px]" />
      <p className="[word-break:break-word] font-['Helvetica_Neue:Medium'] leading-[normal] not-italic relative shrink-0 text-[#535353] text-[16px] w-[210px]" data-node-id="1:170">
        Change employer
      </p>
    </div>
  );
}

function ComponentCardBg({ className }: { className?: string }) {
  return <div className={className || "bg-white border border-[#f0f0f0] border-solid h-[102px] overflow-clip relative rounded-[18px] w-[351px]"} data-node-id="1:17" data-name="component / cardBG" />;
}

export default function Component10Onb3() {
  return (
    <div className="bg-[#dff] border-[#5cd6d6] border-solid border-t-24 relative size-full" data-node-id="74:2924" data-name="10 onb3">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#f4f4f4] border border-black border-solid h-[812px] left-[calc(50%+692.5px)] overflow-clip rounded-[24px] top-[calc(50%+55.5px)] w-[375px]" data-node-id="74:2925" data-name="Account / Transactions">
        <div className="absolute h-[642px] left-[11px] top-[55px] w-[351px]" data-node-id="74:2926" data-name="body">
          <div className="absolute content-stretch flex flex-col gap-[32px] items-center left-0 overflow-clip top-0" data-node-id="74:2927" data-name="vStack.spacing(36)">
            <div className="h-[89px] relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2928" data-name="set">
              <ComponentCardBg className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" />
              <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="74:2930" data-name="card / header">
                <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:2930;30:303">
                  Settings
                </p>
              </div>
              <div className="absolute bottom-[18px] flex items-center justify-center right-[24px] size-[48px]" data-node-id="74:2931">
                <div className="-scale-y-100 flex-none">
                  <button className="block cursor-pointer relative size-[48px]" data-name="button / oval">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgButtonOval} />
                  </button>
                </div>
              </div>
              <div className="absolute right-[20px] size-[18px] top-[20px]" data-node-id="74:2934" data-name="component / notificationBadge">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponentNotificationBadge} />
                <div className="[word-break:break-word] absolute flex flex-col font-['SF_Pro_Text:Regular'] inset-0 justify-center leading-[0] not-italic text-[11px] text-center text-white" data-node-id="I74:2934;133:766">
                  <p className="leading-[normal]">1</p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="74:2935" data-name="vStack.spacing(24)">
              <div className="content-stretch flex flex-col items-start px-[12px] relative shrink-0 w-[351px]" data-node-id="74:2936" data-name="card / header">
                <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:2936;30:303">
                  Transactions
                </p>
              </div>
              <div className="h-[88px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2937" data-name="component / transaction / line">
                <div className="absolute border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2937;102:555" data-name="component / cardBG" />
                <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-none left-[15px] not-italic text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2937;95:395">
                  Total advanced
                </p>
                <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2937;95:396">
                  Total fees
                </p>
                <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2937;95:397">
                  $4
                </p>
                <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none left-[15px] not-italic text-[18px] text-black top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2937;95:398">
                  $960
                </p>
              </div>
              <div className="bg-[#dedede] h-px relative shrink-0 w-[192px]" data-node-id="74:2938" data-name="fillet" />
              <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0" data-node-id="74:2939">
                <div className="content-stretch flex flex-col gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="74:2940" data-name="vStack.spacing(6)">
                  <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2941" data-name="component / transaction / line">
                    <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2941;102:555" data-name="component / cardBG" />
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-none left-[15px] not-italic text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2941;95:395">
                      Salary advance
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2941;95:396">
                      23-07-2020
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2941;95:397">
                      $1
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none left-[15px] not-italic text-[18px] text-black top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2941;95:398">
                      $240
                    </p>
                    <div className="absolute bottom-[6px] right-[12px] size-[24px]" data-node-id="I74:2941;95:426" data-name="icon / 24 / statusDot">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24StatusDot1} />
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="74:2943" data-name="vStack.spacing(6)">
                  <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2944" data-name="component / transaction / line">
                    <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2944;102:555" data-name="component / cardBG" />
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-none left-[15px] not-italic text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2944;95:395">
                      Salary advance
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2944;95:396">
                      23-07-2020
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2944;95:397">
                      $1
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none left-[15px] not-italic text-[18px] text-black top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2944;95:398">
                      $240
                    </p>
                    <div className="absolute bottom-[6px] right-[12px] size-[24px]" data-node-id="I74:2944;95:426" data-name="icon / 24 / statusDot">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24StatusDot1} />
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="74:2946" data-name="vStack.spacing(6)">
                  <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2947" data-name="component / transaction / line">
                    <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2947;102:555" data-name="component / cardBG" />
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-none left-[15px] not-italic text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2947;95:395">
                      Salary advance
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2947;95:396">
                      23-07-2020
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2947;95:397">
                      $1
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none left-[15px] not-italic text-[18px] text-black top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2947;95:398">
                      $240
                    </p>
                    <div className="absolute bottom-[6px] right-[12px] size-[24px]" data-node-id="I74:2947;95:426" data-name="icon / 24 / statusDot">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24StatusDot1} />
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="74:2949" data-name="vStack.spacing(6)">
                  <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2950" data-name="component / transaction / line">
                    <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2950;102:555" data-name="component / cardBG" />
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-none left-[15px] not-italic text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2950;95:395">
                      Salary advance
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2950;95:396">
                      23-07-2020
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2950;95:397">
                      $1
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none left-[15px] not-italic text-[18px] text-black top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2950;95:398">
                      $240
                    </p>
                    <Icon24StatusDot className="absolute bottom-[6px] right-[12px] size-[24px]" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="74:2952" data-name="vStack.spacing(6)">
                  <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2953" data-name="component / transaction / line">
                    <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2953;102:555" data-name="component / cardBG" />
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-none left-[15px] not-italic text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2953;95:395">
                      Salary advance
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2953;95:396">
                      23-07-2020
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2953;95:397">
                      $1
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none left-[15px] not-italic text-[18px] text-black top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2953;95:398">
                      $240
                    </p>
                    <Icon24StatusDot className="absolute bottom-[6px] right-[12px] size-[24px]" />
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="74:2955" data-name="vStack.spacing(6)">
                  <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2956" data-name="component / transaction / line">
                    <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2956;102:555" data-name="component / cardBG" />
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-none left-[15px] not-italic text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2956;95:395">
                      Salary advance
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2956;95:396">
                      23-07-2020
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2956;95:397">
                      $1
                    </p>
                    <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none left-[15px] not-italic text-[18px] text-black top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2956;95:398">
                      $240
                    </p>
                    <Icon24StatusDot className="absolute bottom-[6px] right-[12px] size-[24px]" />
                  </div>
                </div>
              </div>
              <div className="bg-[#dedede] relative rounded-[6px] shrink-0 size-[6px]" data-node-id="74:2958" data-name="fillet" />
            </div>
          </div>
        </div>
        <div className="absolute h-[96px] left-[-1px] top-[715px] w-[375px]" data-node-id="74:2959" data-name="module / footer / account">
          <div className="absolute drop-shadow-[0px_0px_12px_rgba(0,0,0,0.16)] inset-0" data-node-id="I74:2959;85:154" data-name="modules / footer / account">
            <div className="absolute bottom-0 h-[96px] left-0 right-0" data-node-id="I74:2959;85:154;1:2714" data-name="BG">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBg} />
            </div>
            <div className="absolute h-[96px] left-[246px] top-0 w-[117px]" data-node-id="I74:2959;85:154;1:2715" data-name="navbar / tab">
              <div className="absolute left-[40px] size-[38px] top-[10px]" data-node-id="I74:2959;85:154;1:2715;85:35" data-name="icon / 38 / userProfile / on">
                <div className="absolute inset-[-21.71%_-13.38%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon38UserProfileOn} />
                </div>
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#535353] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2959;85:154;1:2715;30:51">
                Account
              </p>
              <div className="absolute inset-[4.17%_24.79%_77.08%_59.83%]" data-node-id="I74:2959;85:154;1:2715;133:1046" data-name="component / notificationDot">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponentNotificationDot} />
              </div>
              <div className="absolute bg-[#5cd6d6] h-[2px] left-0 top-0 w-[117px]" data-node-id="I74:2959;85:154;1:2715;85:40" data-name="activeBar" />
            </div>
            <div className="absolute h-[96px] left-[129px] top-0 w-[117px]" data-node-id="I74:2959;85:154;1:2716" data-name="navbar / tab">
              <Icon38SavingsOff className="absolute left-[40px] size-[38px] top-[10px]" />
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2959;85:154;1:2716;30:51">
                Savings
              </p>
            </div>
            <div className="absolute h-[96px] left-[12px] top-0 w-[117px]" data-node-id="I74:2959;85:154;1:2717" data-name="navbar / tab">
              <div className="absolute left-[40px] size-[38px] top-[10px]" data-node-id="I74:2959;85:154;1:2717;85:35" data-name="icon / 38 / advance / off">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon38AdvanceOff} />
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2959;85:154;1:2717;30:51">
                Advance
              </p>
            </div>
          </div>
        </div>
        <ModuleIPhoneFoundation className="absolute h-[812px] left-[-1px] overflow-clip rounded-[36px] top-[-1px] w-[375px]" />
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[#f4f4f4] border border-black border-solid h-[812px] left-[calc(50%-692.5px)] overflow-clip rounded-[24px] top-[calc(50%+55.5px)] w-[375px]" data-node-id="74:2961" data-name="Account / Settings">
        <div className="absolute h-[642px] left-[11px] top-[55px] w-[351px]" data-node-id="74:2962" data-name="body">
          <div className="absolute content-stretch flex flex-col gap-[36px] items-center left-0 overflow-clip top-0" data-node-id="74:2963" data-name="vStack.spacing(36)">
            <div className="h-[575px] relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2964" data-name="set">
              <ComponentCardBg className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" />
              <div className="absolute content-stretch flex flex-col items-start left-0 px-[24px] py-[30px] top-0 w-[351px]" data-node-id="74:2966" data-name="card / header">
                <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:2966;30:303">
                  Settings
                </p>
              </div>
              <div className="absolute content-stretch flex flex-col gap-[36px] items-start left-0 overflow-clip px-[24px] py-[6px] top-[89px]" data-node-id="74:2967" data-name="vStack.spacing(36).padding(24,6)">
                <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="74:2968" data-name="Vstack.spacing(12)">
                  <ComponentMenuLine className="content-stretch flex gap-[16px] items-center overflow-clip py-[8px] relative shrink-0" />
                  <div className="content-stretch flex gap-[16px] items-center overflow-clip py-[8px] relative shrink-0" data-node-id="74:2970" data-name="component / menuLine">
                    <div className="relative shrink-0 size-[24px]" data-node-id="I74:2970;101:103" data-name="icon / 24 / trash">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Trash} />
                    </div>
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Medium'] leading-[normal] not-italic relative shrink-0 text-[#535353] text-[16px] w-[210px]" data-node-id="I74:2970;101:101">
                      Remove employer
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[16px] items-center overflow-clip py-[8px] relative shrink-0" data-node-id="74:2971" data-name="component / menuLine">
                    <div className="relative shrink-0 size-[24px]" data-node-id="I74:2971;101:103" data-name="icon / 24 / phone">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Phone} />
                    </div>
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Medium'] leading-[normal] not-italic relative shrink-0 text-[#535353] text-[16px] w-[210px]" data-node-id="I74:2971;101:101">
                      Add phone number
                    </p>
                    <div className="relative shrink-0 size-[18px]" data-node-id="I74:2971;133:5199" data-name="component / notificationDot">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponentNotificationDot1} />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[16px] items-center overflow-clip py-[8px] relative shrink-0" data-node-id="74:2972" data-name="component / menuLine">
                    <div className="relative shrink-0 size-[24px]" data-node-id="I74:2972;101:103" data-name="icon / 24 / external-link">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24ExternalLink} />
                    </div>
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Medium'] leading-[normal] not-italic relative shrink-0 text-[#535353] text-[16px] w-[210px]" data-node-id="I74:2972;101:101">
                      Privacy Policy
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="74:2973" data-name="Vstack.spacing(12)">
                  <div className="content-stretch flex gap-[16px] items-center overflow-clip py-[8px] relative shrink-0" data-node-id="74:2974" data-name="component / menuLine">
                    <div className="relative shrink-0 size-[24px]" data-node-id="I74:2974;101:103" data-name="icon / 24 / email">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Email} />
                    </div>
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Medium'] leading-[normal] not-italic relative shrink-0 text-[#535353] text-[16px] w-[210px]" data-node-id="I74:2974;101:101">
                      Send feedback
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[16px] items-center overflow-clip py-[8px] relative shrink-0" data-node-id="74:2975" data-name="component / menuLine">
                    <div className="relative shrink-0 size-[24px]" data-node-id="I74:2975;101:103" data-name="icon / 24 / chat">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24Chat} />
                    </div>
                    <p className="[word-break:break-word] font-['Helvetica_Neue:Medium'] leading-[normal] not-italic relative shrink-0 text-[#535353] text-[16px] w-[210px]" data-node-id="I74:2975;101:101">
                      Get help
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[16px] items-center overflow-clip py-[8px] relative shrink-0" data-node-id="74:2976" data-name="component / menuLine">
                  <div className="relative shrink-0 size-[24px]" data-node-id="I74:2976;101:103" data-name="icon / 24 / log-out">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24LogOut} />
                  </div>
                  <p className="[word-break:break-word] font-['Helvetica_Neue:Medium'] leading-[normal] not-italic relative shrink-0 text-[#535353] text-[16px] w-[210px]" data-node-id="I74:2976;101:101">
                    Logout
                  </p>
                </div>
              </div>
              <div className="absolute bottom-[18px] flex items-center justify-center right-[24px] size-[48px]" data-node-id="74:2977">
                <div className="-scale-y-100 flex-none">
                  <button className="block cursor-pointer relative size-[48px]" data-name="button / oval">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgButtonOval1} />
                  </button>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[24px] items-center overflow-clip relative shrink-0" data-node-id="74:2980" data-name="vStack.spacing(24)">
              <div className="content-stretch flex flex-col items-start px-[12px] relative shrink-0 w-[351px]" data-node-id="74:2981" data-name="card / header">
                <p className="[word-break:break-word] font-['Helvetica_Neue:Bold'] leading-[0.8] not-italic relative shrink-0 text-[36px] text-black tracking-[-0.3px] w-[303px]" data-node-id="I74:2981;30:303">
                  Transactions
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="74:2982" data-name="vStack.spacing(6)">
                <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2983" data-name="component / transaction / line">
                  <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2983;102:555" data-name="component / cardBG" />
                  <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-none left-[15px] not-italic text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2983;95:395">
                    Salary advance
                  </p>
                  <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2983;95:396">
                    23-07-2020
                  </p>
                  <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2983;95:397">
                    $1
                  </p>
                  <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none left-[15px] not-italic text-[18px] text-black top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2983;95:398">
                    $99
                  </p>
                  <Icon24StatusDot className="absolute bottom-[6px] right-[12px] size-[24px]" />
                </div>
                <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2984" data-name="component / transaction / line">
                  <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2984;102:555" data-name="component / cardBG" />
                  <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-none left-[15px] not-italic text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2984;95:395">
                    Salary advance
                  </p>
                  <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2984;95:396">
                    01-07-2020
                  </p>
                  <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2984;95:397">
                    Free
                  </p>
                  <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none left-[15px] not-italic text-[18px] text-black top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2984;95:398">
                    $140
                  </p>
                  <div className="absolute bottom-[6px] right-[12px] size-[24px]" data-node-id="I74:2984;95:426" data-name="icon / 24 / statusDot">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24StatusDot2} />
                  </div>
                </div>
              </div>
              <div className="bg-[#dedede] h-px relative shrink-0 w-[192px]" data-node-id="74:2985" data-name="fillet" />
              <div className="h-[102px] overflow-clip relative rounded-[18px] shrink-0 w-[351px]" data-node-id="74:2986" data-name="component / transaction / line">
                <div className="absolute bg-white border border-[#f0f0f0] border-solid inset-0 overflow-clip rounded-[18px]" data-node-id="I74:2986;102:555" data-name="component / cardBG" />
                <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-none left-[15px] not-italic text-[18px] text-black top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2986;95:395">
                  Total advanced
                </p>
                <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[24px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2986;95:396">
                  Total fees
                </p>
                <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none not-italic right-[15px] text-[18px] text-black text-right top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2986;95:397">
                  $1
                </p>
                <p className="[word-break:break-word] absolute font-['Helvetica_Neue:Regular'] leading-none left-[15px] not-italic text-[18px] text-black top-[48px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2986;95:398">
                  $239
                </p>
                <div className="absolute bottom-[6px] right-[12px] size-[24px]" data-node-id="I74:2986;95:426" data-name="icon / 24 / statusDot">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24StatusDot2} />
                </div>
              </div>
              <div className="[word-break:break-word] flex flex-col font-['Helvetica_Neue:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#8b8b8b] text-[18px] text-center tracking-[-0.3px] w-[294px]" data-node-id="74:2987">
                <p className="leading-none">You’ve advanced 50% of your earned wage. We’ll update your allowance in the next business day.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[96px] left-[-1px] top-[715px] w-[375px]" data-node-id="74:2988" data-name="module / footer / account">
          <div className="absolute drop-shadow-[0px_-6px_18px_rgba(0,0,0,0.06)] inset-0" data-node-id="I74:2988;85:154" data-name="modules / footer / account">
            <div className="absolute bottom-0 h-[96px] left-0 right-0" data-node-id="I74:2988;85:154;1:2714" data-name="BG">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBg} />
            </div>
            <div className="absolute h-[96px] left-[246px] top-0 w-[117px]" data-node-id="I74:2988;85:154;1:2715" data-name="navbar / tab">
              <div className="absolute left-[40px] size-[38px] top-[10px]" data-node-id="I74:2988;85:154;1:2715;85:35" data-name="icon / 38 / userProfile / on">
                <div className="absolute inset-[-21.71%_-13.38%]">
                  <img alt="" className="block max-w-none size-full" src={imgIcon38UserProfileOn} />
                </div>
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#535353] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2988;85:154;1:2715;30:51">
                Account
              </p>
              <div className="absolute inset-[4.17%_24.79%_77.08%_59.83%]" data-node-id="I74:2988;85:154;1:2715;133:1046" data-name="component / notificationDot">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgComponentNotificationDot} />
              </div>
              <div className="absolute bg-[#5cd6d6] h-[2px] left-0 top-0 w-[117px]" data-node-id="I74:2988;85:154;1:2715;85:40" data-name="activeBar" />
            </div>
            <div className="absolute h-[96px] left-[129px] top-0 w-[117px]" data-node-id="I74:2988;85:154;1:2716" data-name="navbar / tab">
              <Icon38SavingsOff className="absolute left-[40px] size-[38px] top-[10px]" />
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2988;85:154;1:2716;30:51">
                Savings
              </p>
            </div>
            <div className="absolute h-[96px] left-[12px] top-0 w-[117px]" data-node-id="I74:2988;85:154;1:2717" data-name="navbar / tab">
              <div className="absolute left-[40px] size-[38px] top-[10px]" data-node-id="I74:2988;85:154;1:2717;85:35" data-name="icon / 38 / advance / off">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon38AdvanceOff} />
              </div>
              <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Helvetica_Neue:Bold'] leading-[normal] left-[calc(50%+0.5px)] not-italic text-[#8b8b8b] text-[12px] text-center top-[54px] tracking-[-0.3px] whitespace-nowrap" data-node-id="I74:2988;85:154;1:2717;30:51">
                Advance
              </p>
            </div>
          </div>
        </div>
        <ModuleIPhoneFoundation className="absolute h-[812px] left-[-1px] overflow-clip rounded-[36px] top-[-1px] w-[375px]" />
      </div>
      <div className="-translate-y-full [word-break:break-word] absolute flex flex-col font-['Roboto_Mono:Medium'] font-medium justify-end leading-[0] left-[calc(50%-880px)] text-[#2d3648] text-[42px] top-[calc(50%-414.5px)] tracking-[-0.84px] whitespace-nowrap" data-node-id="74:2990">
        <p className="leading-[normal]">Onboarding iii</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute content-stretch flex flex-col items-start leading-[30px] left-1/2 text-[20px] top-[calc(50%-181.5px)] w-[882px]" data-node-id="74:2991">
        <p className="font-['Roboto:Bold'] font-bold relative shrink-0 text-[#2d3648] w-full" data-node-id="74:2992" style={{ fontVariationSettings: '"wdth" 100' }}>
          Final nudge
        </p>
        <p className="font-['Roboto:Regular'] font-normal relative shrink-0 text-[#868f97] tracking-[-0.28px] w-full" data-node-id="74:2993" style={{ fontVariationSettings: '"wdth" 100' }}>
          In terms of onboarding steps, adding your phone number was the last one — and it wasn’t mandatory. In fact if the user started the Add Phone flow and didn’t complete it, we’d remove the notification from the navbar. The phone number was required only for certain edge cases, so if the user adds it right away it won’t get in the way later on. But considering the likelihood of it being necessary, we give the user just that one nudge, mostly so they’d know the phone number input is there, and should they need it later on, they’d already been introduced to it.
        </p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute content-stretch flex flex-col items-start left-1/2 text-[20px] top-[calc(50%+189.5px)] w-[882px]" data-node-id="74:2994">
        <p className="font-['Roboto:Bold'] font-bold leading-[30px] relative shrink-0 text-[#2d3648] w-full" data-node-id="74:2995" style={{ fontVariationSettings: '"wdth" 100' }}>
          Interface Design Explorations
        </p>
        <div className="font-['Roboto:Regular'] font-normal leading-[0] relative shrink-0 text-[#868f97] tracking-[-0.28px] w-full whitespace-pre-wrap" data-node-id="74:2996" style={{ fontVariationSettings: '"wdth" 100' }}>
          <p className="leading-[30px] mb-0">Every now and then, a set of constraints makes for a good exploratory incentive (and permission).</p>
          <p className="leading-[30px] mb-0">​</p>
          <p className="mb-0">
            <span className="[word-break:break-word] font-['Roboto:Italic'] font-normal italic leading-[30px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              Constraint #1
            </span>
            <span className="leading-[30px]">{` was the 3 tab navbar — we didn’t want to overwhelm the user with too many tabs, and we also didn’t want to have placeholders for upcoming features when we were still working on the first set.`}</span>
          </p>
          <p className="leading-[30px] mb-0">​</p>
          <p className="mb-0">
            <span className="[word-break:break-word] font-['Roboto:Italic'] font-normal italic leading-[30px]" style={{ fontVariationSettings: '"wdth" 100' }}>
              Constraint #2
            </span>
            <span className="leading-[30px]">{` was the need to show transaction history. This would show both Advances, and Savings (and more later on) and so didn’t quite belong to either screens.`}</span>
          </p>
          <p className="leading-[30px] mb-0">​</p>
          <p className="leading-[30px]">The 3rd tab existed originally as Settings, but all these settings were fairly mute, with notably low chance of usage. So I renamed it Account, which lends to the Account’s Transactions, and also Account Settings, and added a dropdown “menu” at the top for Settings, which when active extended all the way down hiding all transactions (leaving the title) overtaking the screen.</p>
        </div>
      </div>
    </div>
  );
}