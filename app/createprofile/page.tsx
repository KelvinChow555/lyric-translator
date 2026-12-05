//done by Qifan Zhou, page to create user profile
"use client"
import{ProfileSignUpForm} from "@/app/components/profile/ProfileSignUpForm";
export default function CreateProfilePage() {
    return(
        <main>
            <h1>Create Your Profile Here</h1>
            {/* full page load instead of router.push: router.push kept an old copy of /profile that still sent you back here */}
            {/* eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full page load is the point here */}
            <ProfileSignUpForm isNew initialValue={{username:"", bios:""}} onSaved={()=>{window.location.href = "/";}}/>
        </main>
    );
}