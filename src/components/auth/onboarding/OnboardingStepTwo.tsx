'use client';

import React from 'react';
import {TbUsersPlus} from 'react-icons/tb';
import {Label} from '@/components/ui/label';
import CustomInput from '@/components/custom/CustomInput';
import CustomButton from '@/components/custom/CustomButton';
import useOnboardingContext from '@/hooks/useOnboardingContext';
import {useFormik} from 'formik';
import * as yup from 'yup';
import CustomErrorIndicator from '@/components/custom/CustomErrorIndicator';
import useAddUserProfile from '@/hooks/onboarding/useAddUserProfile';
import {toast} from 'sonner';
import {useRouter} from "next/navigation";
import * as Yup from "yup";

const validationSchema = yup.object({
    name: yup.string().required('Le nom de l\'entreprise est requis'),
    website: yup.string().required('Le site web est requis').url('Veuillez entrer une URL valide'),
    address: Yup.string().required('L\'adresse est requise')
});

const OnboardingStepTwo = () => {
    const router = useRouter();
    const {
        name,
        setName,
        website,
        setWebsite,
        address,
        setAddress
    } = useOnboardingContext();
    const {isPending, mutateAsync} = useAddUserProfile();

    const handleNavigateToStepThree = () => {
        const nextStep = 3;

        // update URL param
        const url = new URL(window.location.href);
        url.searchParams.set('step', nextStep.toString());
        router.push(url.toString());
    };

    const formik = useFormik({
        initialValues: {
            name: name || '',
            website: website || '',
            address: address || '',
        },
        validationSchema,
        onSubmit: async (values) => {
            try {
                await mutateAsync({
                    name: values.name,
                    website: values.website,
                    address: values.address,
                });

                setName(values.name);
                setWebsite(values.website);
                setAddress(values.address);

                toast.success('Informations enregistrées', {
                    description:
                        'Vos informations de profil ont été ajoutées avec succès.',
                    position: 'bottom-right',
                    className: '!bg-[#CBF5E5] !text-[#176448] !border !border-[#CBF5E5]',
                    descriptionClassName: '!text-[#176448] !text-xs',
                });
                handleNavigateToStepThree();
            } catch (error) {
                console.log(error);
                toast.error('Échec de l\'ajout des informations de profil', {
                    description: 'Une erreur est survenue, veuillez réessayer plus tard',
                    position: 'bottom-right',
                    className: '!bg-[#DF1C41] !text-white',
                    descriptionClassName: '!text-white !text-xs',
                });
            }
        },
    });

    return (
        <div className="z-10 flex flex-col items-center gap-8 w-full sm:w-[22.5rem]">
            <div
                className="flex justify-center items-center size-12 rounded-[0.625rem] border shadow shadow-[#1018280D] border-[#EAECF0] bg-white">
                <TbUsersPlus className="size-6 text-[#344054]"/>
            </div>
            <div className="flex flex-col items-center gap-3">
                <p className="text-2xl font-semibold tracking-tighter bricolage-grotesque text-center">
                    Informations de l&#39;entreprise
                </p>
                <p className="text-center text-[#475467]">
                    Renseignez les informations de votre entreprise
                </p>
            </div>

            <form
                className="flex flex-col gap-6 w-full"
                onSubmit={formik.handleSubmit}
            >
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="name" className="text-[#344054] text-sm font-medium">
                            Nom de l&#39;entreprise
                        </Label>
                        <CustomInput
                            id="name"
                            name="name"
                            placeholder="Ex : MyHub"
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            isError={formik.touched.name && formik.errors.name !== undefined}
                        />
                        {formik.touched.name && formik.errors.name && (
                            <CustomErrorIndicator message={formik.errors.name}/>
                        )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Label
                            htmlFor="website"
                            className="text-[#344054] text-sm font-medium"
                        >
                            Site web
                        </Label>
                        <CustomInput
                            id="website"
                            name="website"
                            placeholder="Ex : https://myhub.com"
                            value={formik.values.website}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            isError={
                                formik.touched.website &&
                                formik.errors.website !== undefined
                            }
                        />
                        {formik.touched.website && formik.errors.website && (
                            <CustomErrorIndicator message={formik.errors.website}/>
                        )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Label
                            htmlFor="address"
                            className="text-[#344054] text-sm font-medium"
                        >
                            Adresse
                        </Label>
                        <CustomInput
                            id="address"
                            name="address"
                            className="w-full"
                            value={formik.values.address}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            placeholder="Ex : 123 Rue de Paris, 75001 Paris"
                            isError={
                                formik.touched.address && formik.errors.address !== undefined
                            }
                        />
                        {formik.touched.address && formik.errors.address && (
                            <CustomErrorIndicator message={formik.errors.address}/>
                        )}
                    </div>

                </div>

                <div className="flex flex-col gap-0.5">
                    <CustomButton
                        type="submit"
                        className="bricolage-grotesque font-semibold"
                        disabled={isPending}
                        isLoading={isPending}
                    >
                        Continuer
                    </CustomButton>
                </div>
            </form>
        </div>
    );
};

export default OnboardingStepTwo;
