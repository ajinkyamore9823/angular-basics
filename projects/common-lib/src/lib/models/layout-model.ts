export interface NavItem {
    displayName: string;
    disabled?: boolean;
    iconName: string;
    route?: string;
    children?: NavItem[];
}

export interface TopMenuItem {
    id: string;
    name: string;
    disabled: boolean;
}

export interface TabLink {
    label: string;
    path: string;
    permission?: string;
    disabled?: boolean;
}
