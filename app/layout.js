import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import Provider from "./provider";
import ConvexClientProvider from "./ConvexClientProvider";
import { SidebarProvider } from "@/components/ui/sidebar";
import AppSideBar from "@/components/custom/AppSideBar";
import { Toaster } from "@/components/ui/sonner";

export const metadata = {
  title: "Site AI",
  description: "Site.ai lets you create and customize full-stack websites effortlessly with AI—no coding needed. Build your dream site in minutes!",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body>
          <ConvexClientProvider>
            <Provider>
              <SidebarProvider defaultOpen={false}>
                <AppSideBar />
                {children}
                <Toaster />
              </SidebarProvider>
            </Provider>
          </ConvexClientProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
