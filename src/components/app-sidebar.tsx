'use client';

import {
    CreditCardIcon,
    FolderOpenIcon,
    HistoryIcon,
    KeyIcon,
    LogOutIcon,
    StarIcon,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';


const menuItems = [
    {
        title: 'Main',
        items: [
            {
                title: 'Workflows',
                icon: FolderOpenIcon,
                url: '/workflows',
            },
            {
                title: 'Credentials',
                icon: KeyIcon,
                url: '/credentials',
            },
            {
                title: 'Executions',
                icon: HistoryIcon,
                url: '/executions',
            },
        ]
    }
];

export const AppSidebar = () => {
    const pathname = usePathname();
    return (
        <Sidebar collapsible='icon'>
            <SidebarHeader className='list-none'>
                <SidebarMenuItem>
                    <SidebarMenuButton
                        asChild
                        className='gap-x-4 h-10 px-4'
                    >
                        <Link href='/' prefetch>
                            <Image src={'/logos/logo.svg'} width={30} height={30} alt={'nodebase'} />
                            <span className='font-semibold text-sm'>Nodebase</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarHeader>
            <SidebarContent>
                {menuItems.map((group) => (
                    <SidebarGroup key={group.title}>
                        <SidebarGroupContent className='list-none'>
                            <SidebarMenu>
                                {group.items.map((item) => (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton
                                            tooltip={item.title}
                                            isActive={
                                                item.url === '/'
                                                    ? pathname === '/'
                                                    : pathname.startsWith(item.url)
                                            }
                                            asChild
                                            className='gap-x-4 h-10 px-4'
                                        >
                                            <Link href={item.url} prefetch>
                                                <item.icon className='size-4' />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                ))}
            </SidebarContent>
        </Sidebar>
    )
}