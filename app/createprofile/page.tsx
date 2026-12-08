//done by Qifan Zhou, page to create user profile
"use client"
import{ProfileSignUpForm} from "@/app/components/profile/ProfileSignUpForm";
import{CenteredPage, SmallCard, Muted} from "@/app/styles/shared";
export default function CreateProfilePage() {
    return(
        <CenteredPage>
            <SmallCard>
                <h1>Create Your Profile Here</h1>
                <Muted>Pick a username and tell people a little about yourself.</Muted>
                {/* full page load instead of router.push: router.push kept an old copy of /profile that still sent you back here */}
                {/* eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full page load is the point here */}
                <ProfileSignUpForm isNew initialValue={{username:"", bios:""}} onSaved={()=>{window.location.href = "/";}}/>
            </SmallCard>
        </CenteredPage>
    );
}
