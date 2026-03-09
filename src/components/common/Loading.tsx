export const Loading = ({ size = 'md', text }: { size?: 'sm' | 'md' | 'lg'; text?: string }) => {
    const sizes = { sm: 'w-5 h-5 border-2', md: 'w-8 h-8 border-3', lg: 'w-12 h-12 border-4' };
    return (
        <div className="flex flex-col items-center justify-center gap-3">
            <div className={`${sizes[size]} border-green-200 border-t-green-600 rounded-full animate-spin`} />
            {text && <p className="text-green-700 text-sm font-medium">{text}</p>}
        </div>
    );
};

export const PageLoading = () => (
    <div className="min-h-[400px] flex items-center justify-center">
        <Loading size="lg" text="Đang tải..." />
    </div>
);