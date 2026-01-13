'use client';

import {
    createContext,
    Dispatch,
    FC,
    ReactNode,
    SetStateAction,
    useMemo,
    useState,
} from 'react';

interface OnboardingContextProps {
    name: string;
    setName: Dispatch<SetStateAction<string>>;
    website: string;
    setWebsite: Dispatch<SetStateAction<string>>;
}

export const OnboardingContext = createContext<
    OnboardingContextProps | undefined
>(undefined);

const OnboardingContextProvider: FC<{ children: ReactNode }> = ({
                                                                    children,
                                                                }) => {
    const [name, setName] = useState<string>('');
    const [website, setWebsite] = useState<string>('');

    const value = useMemo(
        () => ({
            name,
            setName,
            website,
            setWebsite,
        }),
        [
            name,
            website,
        ]
    );

    return (
        <OnboardingContext.Provider value={value}>
            {children}
        </OnboardingContext.Provider>
    );
};

export default OnboardingContextProvider;
