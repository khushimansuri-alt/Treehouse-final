import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
  FaXTwitter,
  FaLinkedinIn,
} from 'react-icons/fa6';

const SOCIALS = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/reel/DeUiG-UIsP1/',
    icon: FaInstagram,
    hoverClass: 'hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:border-transparent hover:text-white',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/treehousehighschoolkarvenagar',
    icon: FaFacebookF,
    hoverClass: 'hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/watch?v=cKynYrEYNxI',
    icon: FaYoutube,
    hoverClass: 'hover:bg-[#FF0000] hover:border-[#FF0000] hover:text-white',
  },
  {
    name: 'WhatsApp',
    url: 'https://wa.me/918291116885?text=Hello%20Tree%20House%20High%20School',
    icon: FaWhatsapp,
    hoverClass: 'hover:bg-[#25D366] hover:border-[#25D366] hover:text-white',
  },
  {
    name: 'X',
    url: 'https://x.com/',
    icon: FaXTwitter,
    hoverClass: 'hover:bg-[#000000] hover:border-[#000000] hover:text-white',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/',
    icon: FaLinkedinIn,
    hoverClass: 'hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white',
  },
];

export default function SocialLinks({ variant = 'dark', size = 'md' }) {
  const btnSize = size === 'sm' ? 'h-8 w-8 text-xs' : 'h-10 w-10 text-sm';
  const baseTone =
    variant === 'dark'
      ? 'border-white/25 text-white/90'
      : 'border-[#E7EAE5] text-[#172B2A] bg-white';

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {SOCIALS.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            className={`flex ${btnSize} items-center justify-center rounded-full border transition-all duration-200 ${baseTone} ${item.hoverClass}`}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
