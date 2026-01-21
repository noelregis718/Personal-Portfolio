import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Me | Noel Regis",
    description: "Product designer with a background in engineering. Grew up in St. Petersburg building websites and eventually moved into iOS development before finding lane in product design.",
};

export default function Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
