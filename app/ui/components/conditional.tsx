export const Conditional = ({ showWhen, children }: { showWhen: boolean, children: React.ReactNode }) => {
    return showWhen ? <>{children}</> : null;
};