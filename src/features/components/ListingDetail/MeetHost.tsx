import React from "react";
import { Award, Briefcase, Globe, ShieldCheck, Star } from "lucide-react";

interface CoHost {
  name: string;
  avatarUrl: string;
}

interface MeetYourHostProps {
  hostName?: string;
  avatarUrl?: string;
  isSuperhost?: boolean;
  reviewsCount?: number;
  rating?: number;
  yearsHosting?: number;
  work?: string;
  languages?: string[];
  bio?: string;
  coHosts?: CoHost[];
  responseRate?: number;
  responseTime?: string;
  onMessageHost?: () => void;
}

export const MeetYourHost: React.FC<MeetYourHostProps> = ({
  hostName = "Lily",
  avatarUrl = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
  isSuperhost = true,
  reviewsCount = 787,
  rating = 4.9,
  yearsHosting = 7,
  work = "business owner",
  languages = ["English", "Thai"],
  bio = "Hello, im Lily . I live and born in Chiangmai . I can help you plan your trip and arrange a private tour for you :)",
  coHosts = [
    {
      name: "Pui",
      avatarUrl:
        "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=100",
    },
    {
      name: "Sclass",
      avatarUrl:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&q=80&w=100",
    },
  ],
  responseRate = 100,
  responseTime = "within an hour",
  onMessageHost,
}) => {
  return (
        <section
      id="host"
      aria-label="Meet your host"
      className="mt-8 w-full border-t border-gray-200 pt-10"
    >

      <h2 className="mb-7 text-[22px] font-[530] leading-[26px] text-[#222222]">
        Meet your host
      </h2>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
        {/* Left Column: Host Card + Meta + Bio */}
        <div className="space-y-6 md:col-span-5">
          <div className="flex w-full max-w-[380px] items-center justify-between gap-6 rounded-[24px] border border-[#EBEBEB] bg-white px-7 py-6 shadow-[0_8px_28px_rgba(0,0,0,0.08)]">
            <div className="flex flex-1 flex-col items-center text-center">
              <div className="relative mb-2.5 h-24 w-24">
                <img
                  src={avatarUrl}
                  alt={hostName}
                  className="h-full w-full rounded-full border border-gray-200 object-cover"
                />
                {isSuperhost && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0.5 right-0.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#E00B5A] text-white shadow-sm"
                  >
                    <Award className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>

              <h3 className="text-[28px] font-bold leading-tight text-[#222222]">
                {hostName}
              </h3>

              {isSuperhost && (
                <div className="mt-1 flex items-center gap-1 text-[13px] font-medium text-[#222222]">
                  <Award className="h-3.5 w-3.5 text-[#222222]" />
                  <span>Superhost</span>
                </div>
              )}
            </div>

            <div className="flex w-[98px] shrink-0 flex-col gap-3 border-l border-[#EBEBEB] pl-5">
              <div>
                <div className="text-[18px] font-bold leading-tight text-[#222222]">
                  {reviewsCount}
                </div>
                <div className="text-[11px] font-semibold text-[#222222]">
                  Reviews
                </div>
              </div>

              <div className="h-px bg-[#EBEBEB]" />

              <div>
                <div className="flex items-center gap-1 text-[18px] font-bold leading-tight text-[#222222]">
                  <span>{rating}</span>
                  <Star className="h-3.5 w-3.5 fill-current text-[#222222]" />
                </div>
                <div className="text-[11px] font-semibold text-[#222222]">
                  Rating
                </div>
              </div>

              <div className="h-px bg-[#EBEBEB]" />

              <div>
                <div className="text-[18px] font-bold leading-tight text-[#222222]">
                  {yearsHosting}
                </div>
                <div className="text-[11px] font-semibold text-[#222222]">
                  Years hosting
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3.5 text-[16px] font-[400] leading-[20px] text-[#222222]">
            <div className="flex items-center gap-3">
              <Briefcase className="h-5 w-5 shrink-0 text-[#222222]" strokeWidth={1.6} />
              <span>My work: {work}</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="h-5 w-5 shrink-0 text-[#222222]" strokeWidth={1.6} />
              <span>Speaks {languages.join(" and ")}</span>
            </div>
          </div>

          <p className="max-w-[390px] whitespace-pre-line text-[16px] font-[400] leading-[24px] text-[#222222]">
            {bio} <br/> . 
          </p>
        </div>

        {/* Right Column: Superhost, Co-hosts, Details, CTA & Notice */}
        <div className="flex flex-col justify-between md:col-span-7">
          <div className="space-y-7">
            {isSuperhost && (
              <div className="space-y-1.5">
                <h3 className="text-[20px] font-[530] leading-[24px] text-[#222222]">
                  {hostName} is a Superhost
                </h3>
                <p className=" mt-3 max-w-full text-[16px] font-[400] leading-[20px] text-[#222222]">
                  Superhosts are experienced, highly rated hosts who are
                  committed to providing great <br/>  stays for guests.
                </p>
              </div>
            )}

            {coHosts.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-[18px] font-semibold text-[#222222]">
                  Co-hosts
                </h3>
                <div className="flex flex-wrap items-center gap-6">
                  {coHosts.map((coHost) => (
                    <div
                      key={coHost.name}
                      className="flex items-center gap-3"
                    >
                      <img
                        src={coHost.avatarUrl}
                        alt={coHost.name}
                        className="h-10 w-10 rounded-full border border-gray-200 object-cover"
                      />
                      <span className="text-[15px] font-medium text-[#222222]">
                        {coHost.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <h3 className="text-[18px] font-semibold text-[#222222]">
                Host details
              </h3>
              <div className="mt-3 space-y-0.5 text-[15px] text-[#222222]">
                <p>Response rate: {responseRate}%</p>
                <p>Responds {responseTime}</p>
              </div>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={onMessageHost}
                className="cursor-pointer rounded-xl bg-[#F2F2F2] px-6 py-3.5 text-[15px] font-semibold text-[#222222] transition-colors hover:bg-[#E5E5E5] active:scale-[0.99]"
              >
                Message host
              </button>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-200 pt-6">
            <div className="flex max-w-[540px] items-center gap-3.5 text-[12px] leading-relaxed text-[#717171]">
              <ShieldCheck
                className="h-6 w-6 shrink-0 text-[#E00B5A]"
                strokeWidth={1.75}
              />
              <p>
                To help protect your payment, always use Airbnb to send money
                and communicate with hosts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetYourHost;
