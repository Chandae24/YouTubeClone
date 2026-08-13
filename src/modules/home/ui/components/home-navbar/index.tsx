import { SidebarTrigger } from "@/components/ui/sidebar";
import { Link } from "lucide-react";
import Image from "next/image";
export const HomeNavbar =() => {
    return (
        <nav className="fixed top-0 left-0 right-0 h-16 bg-white flex items-center px-2 pr-5 z-50">
            <div className = "flex items-center gap-4 w-full">
                {/* Menu button and Logo */}
                <div className="flex items-center flex-shrink-0">
                    <SidebarTrigger />
                    <Link href="/">
                        <div className="p-2 flex items-center gap-1">
                            <Image src="images/youtube.svg" alt="Logo" width={32} height={32} />
                            <p className="text-xl font-semibold tracking-tight">Youtube Clone</p>
                        </div>
                    </Link> 
                </div>
            </div>
            
            {/* Search bar and user actions */}
            <div className="flex flex-justify">

            </div>
        </nav>
    );
};