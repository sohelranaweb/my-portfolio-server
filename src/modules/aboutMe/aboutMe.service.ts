// import { AboutMe, Prisma } from "@prisma/client";
// import { prisma } from "../../config/db";

// const createAboutMe = async (
//   payload: Prisma.AboutMeCreateInput
// ): Promise<AboutMe> => {
//   // console.log({ payload });
//   const createdPost = await prisma.aboutMe.create({
//     data: payload,
//   });
//   return createdPost;
// };

// export const AboutMeService = {
//   createAboutMe,
// };

// aboutMe.service.ts
import { AboutMe, Prisma } from "@prisma/client";
import { prisma } from "../../config/db";

const createAboutMe = async (
  payload: Prisma.AboutMeCreateInput
): Promise<AboutMe> => {
  const createdAboutMe = await prisma.aboutMe.create({
    data: {
      profile: payload.profile,
      journey: payload.journey,
      contactInfo: payload.contactInfo, // optional, default empty
      skills: payload.skills,
      services: payload.services, // now stored directly as JSON
    },
  });

  return createdAboutMe;
};

const getAboutMe = async (): Promise<AboutMe | null> => {
  const aboutMeData = await prisma.aboutMe.findFirst({});

  return aboutMeData;
};

const deleteAboutMe = async () => {
  // Assuming only one record exists
  const aboutMe = await prisma.aboutMe.findFirst();
  if (!aboutMe) throw new Error("No AboutMe record found");

  const deleted = await prisma.aboutMe.delete({
    where: { id: aboutMe.id },
  });

  return deleted;
};

export const AboutMeService = {
  createAboutMe,
  getAboutMe,
  deleteAboutMe,
};
