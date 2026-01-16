import React from 'react';

const Skeleton = ({ className, ...props }) => {
    return (
        <div
            className={`animate-pulse bg-gray-200 rounded ${className}`}
            {...props}
        />
    );
};

export const ProductCardSkeleton = () => (
    <div className="group block">
        <Skeleton className="w-full aspect-w-1 aspect-h-1 mb-4 rounded-sm" />
        <div className="flex justify-between items-start">
            <div className="w-full">
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/4" />
            </div>
        </div>
    </div>
);

export const ProductDetailSkeleton = () => (
    <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 lg:items-start">
        <Skeleton className="w-full aspect-w-1 aspect-h-1 rounded-sm sm:aspect-w-2 sm:aspect-h-3" />
        <div className="mt-10 px-4 sm:px-0 sm:mt-16 lg:mt-0">
            <Skeleton className="h-8 w-3/4 mb-4" />
            <Skeleton className="h-8 w-1/4 mb-6" />
            <div className="space-y-4">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
            </div>
            <Skeleton className="h-12 w-full mt-10" />
        </div>
    </div>
);

export default Skeleton;
