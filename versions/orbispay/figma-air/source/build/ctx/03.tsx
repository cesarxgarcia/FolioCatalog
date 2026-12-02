const imgLine10 = "https://www.figma.com/api/mcp/asset/9724dccb-8418-4a11-ba41-7350de8aa5e9.svg";
const imgLine9 = "https://www.figma.com/api/mcp/asset/eea33a9c-66bb-4548-a95b-3001a4c06ec5.svg";
const imgLine11 = "https://www.figma.com/api/mcp/asset/61989cdf-cf66-45ab-8683-4925b8822087.svg";
const imgLine13 = "https://www.figma.com/api/mcp/asset/22e2eeda-0de4-470c-aeca-32d01668e100.svg";

export default function Component03Suite() {
  return (
    <div className="bg-white relative size-full" data-node-id="74:1285" data-name="03 suite">
      <p className="[word-break:break-word] absolute font-['Roboto:Bold'] font-bold leading-[normal] left-[calc(50%-630px)] text-[#2d3648] text-[69px] top-[calc(50%-369.5px)] tracking-[-1.38px] whitespace-nowrap" data-node-id="74:1286" style={{ fontVariationSettings: '"wdth" 100' }}>
        Financial suite
      </p>
      <div className="[word-break:break-word] absolute font-['Roboto:Light'] font-light leading-[0] left-[calc(50%-630px)] text-[#868f97] text-[32px] top-[calc(50%-208.5px)] tracking-[0.32px] w-[584px] whitespace-pre-wrap" data-node-id="74:1287" style={{ fontVariationSettings: '"wdth" 100' }}>
        <p className="leading-[normal] mb-0">Very ambitious project from the start. The idea was to combine all major aspects of personal finance and aggregate it in a single app.</p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal] mb-0">The starting point was advance wages, and (recurring) saving. From there we’d expand into automated bill payments (up front or installments), private pension, investing, and international money remittance.</p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal]">Advance wages (pay-you-before-payday) seemed like a simple enough proposition to tackle. We quickly learned otherwise.</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[var(--pure-white,white)] h-[318px] left-[calc(50%+434px)] top-[calc(50%+56.5px)] w-[632px]" data-node-id="74:1288">
        <div className="absolute bg-[#e5f8f8] inset-[21px_28px_28px_28px]" data-node-id="74:1289" />
        <div className="absolute content-stretch flex gap-[11px] items-baseline justify-center left-0 right-0 top-[-11px]" data-node-id="74:1290">
          <div className="h-0 relative shrink-0 w-[64px]" data-node-id="74:1291">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine10} />
            </div>
          </div>
          <div className="[word-break:break-word] flex flex-col font-['Roboto_Mono:Medium'] font-medium justify-end leading-[0] relative shrink-0 text-[#2d3648] text-[42px] tracking-[-1.68px] whitespace-nowrap" data-node-id="74:1292">
            <p className="leading-[42px]">Advance Wages flow</p>
          </div>
          <div className="flex-[1_0_0] h-0 min-w-px relative" data-node-id="74:1293">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine9} />
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 flex items-center justify-center left-[33px] top-0 w-0" data-node-id="74:1294" style={{ containerType: "size" }}>
          <div className="-rotate-90 flex-none h-[0px] w-[100cqh]">
            <div className="relative size-full">
              <div className="absolute inset-[-1px_0_0_0]">
                <img alt="" className="block max-w-none size-full" src={imgLine11} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 flex items-center justify-center right-[32px] top-0 w-0" data-node-id="74:1295" style={{ containerType: "size" }}>
          <div className="-rotate-90 flex-none h-[0px] w-[100cqh]">
            <div className="relative size-full">
              <div className="absolute inset-[-1px_0_0_0]">
                <img alt="" className="block max-w-none size-full" src={imgLine11} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-[32px] h-0 left-0 right-0" data-node-id="74:1296">
          <div className="absolute inset-[-1px_0_0_0]">
            <img alt="" className="block max-w-none size-full" src={imgLine13} />
          </div>
        </div>
        <div className="absolute content-stretch flex items-center justify-center left-[32px] p-[48px] right-[32px] top-[11px]" data-node-id="74:1297">
          <ul className="[word-break:break-word] block flex-[1_0_0] font-['Roboto_Mono:Regular'] font-normal leading-[0] list-disc min-w-px relative text-[#2d3648] text-[22px] tracking-[0.22px]" data-node-id="74:1298">
            <li className="mb-0 ms-[33px]">
              <span className="leading-[40px]">{`Calculate due wages <today>`}</span>
            </li>
            <li className="mb-0 ms-[33px]">
              <span className="leading-[40px]">User chooses amount</span>
            </li>
            <li className="mb-0 ms-[33px]">
              <span className="leading-[40px]">Confirm transaction</span>
            </li>
            <li className="ms-[33px]">
              <span className="leading-[40px]">Show remainder of salary after advance</span>
            </li>
          </ul>
        </div>
      </div>
      <p className="[word-break:break-word] absolute font-['Roboto:Regular'] font-normal leading-[30px] left-[calc(50%+247px)] text-[#868f97] text-[20px] top-[calc(50%+223.5px)] tracking-[-0.28px] w-[375px]" data-node-id="74:1299" style={{ fontVariationSettings: '"wdth" 100' }}>
        This turned out the be a lot more complex.
      </p>
    </div>
  );
}