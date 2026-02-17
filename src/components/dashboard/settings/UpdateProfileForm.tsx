import React from 'react';
import {Profile} from '@/types/auth/Profile';
import {Label} from '@/components/ui/label';
import CustomInput from '@/components/custom/CustomInput';
import CustomErrorIndicator from '@/components/custom/CustomErrorIndicator';
import CustomButton from '@/components/custom/CustomButton';
import {useFormik} from 'formik';
import {toast} from 'sonner';
import {useQueryClient} from '@tanstack/react-query';
import useUpdateProfile from '@/hooks/auth/useUpdateProfile';
import * as Yup from 'yup';

const validationSchema = Yup.object({
    firstname: Yup.string().required('Le prénom est requis'),
    lastname: Yup.string().required('Le nom est requis'),
    name: Yup.string().required('Le nom d\'entreprise est requis'),
    website: Yup.string()
        .required('Le site web est requis')
        .url('Veuillez entrer une URL valide'),
    address: Yup.string().required('L\'adresse est requise')
});

interface UpdateProfileFormProps {
    data: Profile;
}

const UpdateProfileForm = ({data}: UpdateProfileFormProps) => {
    const queryClient = useQueryClient();
    const {isPending: updateIsPending, mutateAsync: updateProfile} =
        useUpdateProfile();

    const formik = useFormik({
        enableReinitialize: true,
        initialValues: {
            firstname: data?.firstname || '',
            lastname: data?.lastname || '',
            name: data?.name || '',
            website: data?.website || '',
            address: data?.address || '',
        },
        validationSchema,
        onSubmit: async (values) => {
            try {
                await updateProfile(values);
                queryClient.setQueryData(['get-me'], (oldData: Profile) => {
                    if (!oldData) return oldData;
                    return {
                        ...oldData,
                        ...values,
                    };
                });
                toast.success('Profil mis à jour avec succès', {
                    description: 'Vos informations ont été mises à jour.',
                    position: 'bottom-right',
                    className: '!bg-[#CBF5E5] !text-[#176448] !border !border-[#CBF5E5]',
                    descriptionClassName: '!text-[#176448] !text-xs',
                });
            } catch (error) {
                console.log(error);
                toast.error('Une erreur est survenue', {
                    description:
                        'Un problème est survenu lors de la mise à jour de vos informations. Veuillez réessayer plus tard.',
                    position: 'bottom-right',
                    className: '!bg-[#DF1C41] !text-white',
                    descriptionClassName: '!text-white !text-xs',
                });
            }
        },
    });

    return (
        <form className="flex flex-col gap-6 pb-6" onSubmit={formik.handleSubmit}>
            <div className="flex flex-col gap-1">
                <p className="font-semibold text-lg text-[#101828]">Profil</p>
                <p className="text-sm text-[#475467]">
                    Veuillez renseigner vos informations personnelles.
                </p>
            </div>
            <hr/>

            <div className="flex flex-col gap-5">
                <div className="grid lg:grid-cols-4 gap-1.5 lg:gap-8">
                    <Label htmlFor="firstname" className="md:w-96">
                        Prénom
                    </Label>
                    <div className="col-span-2">
                        <CustomInput
                            id="firstname"
                            name="firstname"
                            className="w-full"
                            value={formik.values.firstname}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            isError={
                                formik.touched.firstname &&
                                formik.errors.firstname !== undefined
                            }
                        />
                        {formik.touched.firstname && formik.errors.firstname && (
                            <CustomErrorIndicator message={formik.errors.firstname}/>
                        )}
                    </div>
                </div>
                <div className="grid lg:grid-cols-4 gap-1.5 lg:gap-8">
                    <Label htmlFor="lastname" className="md:w-96">
                        NOM
                    </Label>
                    <div className="col-span-2">
                        <CustomInput
                            id="lastname"
                            name="lastname"
                            className="w-full"
                            value={formik.values.lastname}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            isError={
                                formik.touched.lastname && formik.errors.lastname !== undefined
                            }
                        />
                        {formik.touched.lastname && formik.errors.lastname && (
                            <CustomErrorIndicator message={formik.errors.lastname}/>
                        )}
                    </div>
                </div>

                <hr/>

                <div className="grid lg:grid-cols-4 gap-1.5 lg:gap-8">
                    <Label htmlFor="name" className="md:w-96">
                        Nom d&#39;entreprise
                    </Label>
                    <div className="col-span-2">
                        <CustomInput
                            id="name"
                            name="name"
                            className="w-full"
                            value={formik.values.name}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            isError={
                                formik.touched.name && formik.errors.name !== undefined
                            }
                        />
                        {formik.touched.name && formik.errors.name && (
                            <CustomErrorIndicator message={formik.errors.name}/>
                        )}
                    </div>
                </div>

                <div className="grid lg:grid-cols-4 gap-1.5 lg:gap-8">
                    <Label htmlFor="website" className="md:w-96">
                        Site web
                    </Label>
                    <div className="col-span-2">
                        <CustomInput
                            id="website"
                            name="website"
                            className="w-full"
                            value={formik.values.website}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            isError={
                                formik.touched.website && formik.errors.website !== undefined
                            }
                        />
                        {formik.touched.website && formik.errors.website && (
                            <CustomErrorIndicator message={formik.errors.website}/>
                        )}
                    </div>
                </div>

                <div className="grid lg:grid-cols-4 gap-1.5 lg:gap-8">
                    <Label htmlFor="address" className="md:w-96">
                        Adresse
                    </Label>
                    <div className="col-span-2">
                        <CustomInput
                            id="address"
                            name="address"
                            className="w-full"
                            value={formik.values.address}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            isError={
                                formik.touched.address && formik.errors.address !== undefined
                            }
                        />
                        {formik.touched.address && formik.errors.address && (
                            <CustomErrorIndicator message={formik.errors.address}/>
                        )}
                    </div>
                </div>
            </div>

            <hr/>
            <div className="flex justify-end items-center w-full gap-3">
                <CustomButton
                    type="button"
                    className="bg-white border border-[#D0D5DD] text-[#344054] hover:bg-gray-100"
                    onClick={() => formik.resetForm()}
                >
                    Annuler
                </CustomButton>
                <CustomButton
                    type="submit"
                    disabled={updateIsPending}
                    isLoading={updateIsPending}
                    className="min-w-32"
                >
                    Enregistrer
                </CustomButton>
            </div>
        </form>
    );
};

export default UpdateProfileForm;