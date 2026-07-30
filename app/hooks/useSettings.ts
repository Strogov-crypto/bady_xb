"use client";

import { useEffect, useState } from "react";


export type Settings = {
  id:number;
  projectName:string;
  description:string;
  registrationEnabled:boolean;
  notificationsEnabled:boolean;
  primaryColor:string;
};



export function useSettings(){

  const [settings,setSettings] =
    useState<Settings | null>(null);



  useEffect(()=>{


    async function loadSettings(){

      try{

        const res = await fetch(
          "/api/settings",
          {
            cache:"no-store"
          }
        );


        if(!res.ok){
          return;
        }


        const data =
          await res.json();


        console.log(
          "SETTINGS:",
          data
        );


        setSettings(data);


      }catch(error){

        console.error(
          "SETTINGS LOAD ERROR",
          error
        );

      }

    }



    loadSettings();


  },[]);



  return settings;

}