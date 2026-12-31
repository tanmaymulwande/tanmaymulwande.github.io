import { PROFILE } from "@/lib/profile";
import {
  ArrowUpRightIcon,
  DownloadIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from "./Icons";

export function ContactActions() {
  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-col divide-y divide-[#DCE4EC] border-y border-[#DCE4EC]">
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label={`Email Tanmay Mulwande at ${PROFILE.email}`}
          className="contact-row group flex items-center justify-between gap-4 py-4.5"
        >
          <span className="flex min-w-0 items-center gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] text-[#202B3C] ring-1 ring-[#E5E8EB] transition-transform duration-200 group-hover:scale-[1.04]">
              <MailIcon />
            </span>
            <span className="min-w-0">
              <span className="type-label block text-[#64707D]">Email</span>
              <span className="mt-0.5 block truncate text-[0.96875rem] font-medium text-[#20242A]">
                {PROFILE.email}
              </span>
            </span>
          </span>
          <ArrowUpRightIcon className="shrink-0 text-[#64707D] transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#202B3C]" />
        </a>

        <a
          href={`tel:${PROFILE.phoneHref}`}
          aria-label={`Call Tanmay Mulwande at ${PROFILE.phone}`}
          className="contact-row group flex items-center justify-between gap-4 py-4.5"
        >
          <span className="flex min-w-0 items-center gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] text-[#202B3C] ring-1 ring-[#E5E8EB] transition-transform duration-200 group-hover:scale-[1.04]">
              <PhoneIcon />
            </span>
            <span className="min-w-0">
              <span className="type-label block text-[#64707D]">Telephone</span>
              <span className="mt-0.5 block text-[0.96875rem] font-medium text-[#20242A] tabular-nums">
                {PROFILE.phone}
              </span>
            </span>
          </span>
          <ArrowUpRightIcon className="shrink-0 text-[#64707D] transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#202B3C]" />
        </a>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Tanmay Mulwande's LinkedIn profile in a new tab"
          className="contact-row group flex items-center justify-between gap-4 py-4.5"
        >
          <span className="flex min-w-0 items-center gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] text-[#202B3C] ring-1 ring-[#E5E8EB] transition-transform duration-200 group-hover:scale-[1.04]">
              <LinkedInIcon />
            </span>
            <span className="min-w-0">
              <span className="type-label block text-[#64707D]">LinkedIn</span>
              <span className="mt-0.5 block text-[0.96875rem] font-medium text-[#20242A]">
                linkedin.com/in/tanmay-mulwande
              </span>
            </span>
          </span>
          <ArrowUpRightIcon className="shrink-0 text-[#64707D] transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#202B3C]" />
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <a href={`mailto:${PROFILE.email}`} className="btn-primary">
          <MailIcon />
          <span>Send Email</span>
        </a>

        <a
          href={PROFILE.resumePath}
          download={PROFILE.resumeFilename}
          className="btn-secondary btn-download-shift"
        >
          <DownloadIcon className="download-glyph" />
          <span>Download Resume</span>
        </a>
      </div>
    </div>
  );
}
