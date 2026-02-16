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
    address: string;
    setAddress: Dispatch<SetStateAction<string>>;
}

export const OnboardingContext = createContext<
    OnboardingContextProps | undefined
>(undefined);

const OnboardingContextProvider: FC<{ children: ReactNode }> = ({
                                                                    children,
                                                                }) => {
    const [name, setName] = useState<string>('');
    const [website, setWebsite] = useState<string>('');
    const [address, setAddress] = useState<string>('');

    const value = useMemo(
        () => ({
            name,
            setName,
            website,
            setWebsite,
            address,
            setAddress,
        }),
        [
            name,
            website,
            address,
        ]
    );

    return (
        <OnboardingContext.Provider value={value}>
            {children}
        </OnboardingContext.Provider>
    );
};

export default OnboardingContextProvider;
