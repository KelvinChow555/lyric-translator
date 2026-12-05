//done by Qifan Zhou real profilepage page
"use server"
import{redirect} from "next/navigation";
import getCollection,{PROFILES_COLLECTION} from "@/lib/databse/db";
import{getUser} from "@/lib/userprofile/session";
import{ProfileComponent} from "@/components/profile/ProfileComponent";
import {Library} from
export default async function ProfilePage(){
    const user = await getUser();
    if(!user){
        redirect('/sign-in'); //if user is not found from the session require login with google again
    }
    const profileCollection = await getCollection(PROFILES_COLLECTION); //get collection from mongo
    const profile = await profileCollection.findOne({userid: user.id});
    if(!profile){
        redirect('/createprofile'); //if cannot find a profile in the collection require sign up
    }
    return(
        <main>
            <ProfileComponent profile={{username: profile.username, bios: profile.bios, avatarUrl: user.image ?? null}}/>
            <Library/>
            <h2>Library</h2>
        </main>
    );
}