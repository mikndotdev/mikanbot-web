import { useLogto } from "@logto/react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { Outlet, useLocation } from "react-router";
import { AccountPill } from "@/components/AccountPill";
import { BrandLogo } from "@/components/BrandLogo";
import { Footer } from "@/components/mikn/Footer";
import { Header } from "@/components/mikn/Header";
import { useSignIn } from "@/lib/auth";
import MikanCat from "@/assets/img/mikan-cat.png";

const copyright = `2020-${new Date().getFullYear()} MikanDev`;

const navigation = [
  { name: "Home", href: "/" },
  { name: "Dencha", href: "/dencha" },
  { name: "Settings", href: "/settings" },
];

const social = [{ name: "GitHub", href: "https://github.com/mikndotdev", icon: SiGithub }];

const links = [
  {
    name: "Resources",
    children: [
      { name: "Account Center", href: "https://account.mikandev.com/" },
      { name: "MikanDev", href: "https://mikn.dev" },
    ],
  },
  {
    name: "Support",
    children: [{ name: "Contact", href: "https://mikn.dev/contact" }],
  },
  {
    name: "Legal",
    children: [
      { name: "Terms", href: "https://docs.mikn.dev/legal/terms" },
      { name: "Privacy", href: "https://docs.mikn.dev/legal/privacy" },
    ],
  },
];

export function Layout() {
  const { pathname } = useLocation();
  const { isAuthenticated } = useLogto();
  const signIn = useSignIn();

  return (
    <>
      <Header
        brand={{ name: "MikanBot", href: "/", logo: <BrandLogo />, showTitle: false }}
        navigation={navigation}
        buttons={isAuthenticated ? [] : [{ title: "Sign in", onClick: () => signIn() }]}
        actions={isAuthenticated && <AccountPill />}
        color="#FF7700"
        current={pathname}
      />
      <main className="mx-auto min-h-svh max-w-5xl px-4 py-24 md:px-8">
        <Outlet />
      </main>
      <Footer
        social={social}
        links={links}
        copyright={copyright}
        className="bg-secondary font-bold text-white"
      >
        <div className="flex items-center self-end">
          <img src={MikanCat} width={200} height={100} alt=":3" className="mb-0 ml-2" />
        </div>
      </Footer>
    </>
  );
}
