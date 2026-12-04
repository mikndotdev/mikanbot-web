import { Link } from "react-router";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    href: "/dencha",
    title: "Dencha",
    description: "Your current train, ride history and stats from MikanBot.",
  },
  { href: "/settings", title: "Settings", description: "Control what MikanBot shares about you." },
];

export function Home() {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-4xl font-bold">MikanBot</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {features.map((feature) => (
          <Link key={feature.href} to={feature.href}>
            <Card className="transition-colors hover:bg-card/80">
              <CardHeader>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
