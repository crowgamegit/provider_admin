declare module '*.module.scss' {
    const classes: { [key: string]: string };
    export default classes;
}

declare module 'classnames';
declare module '@tailwindcss/vite';
