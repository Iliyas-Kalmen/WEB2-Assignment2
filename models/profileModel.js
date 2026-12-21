const profiles = [
    {
        id: 1,
        name: "Iliyas Kalmen",
        email: "kalmeniliyas@gmail.com",
        title: "Backend Developer",
        biography: "I am an AITU student"
    },
    {
        id: 2,
        name: "Bekarys Kambarov",
        email: "BekarysKambarov@gmail.com",
        title: "Frontend Developer",
        biography: "I am a dance machine"
    }
];
let nextId = 3;

function getAllProfiles() {
    return profiles;
}

function getProfileById(id) {
    return profiles.find(profile => profile.id === id);
}

function createProfile(data) {
    const newProfile = {
        ...data,
        id: nextId++
    };

    profiles.push(newProfile);
    return newProfile;
}
function updateProfile(id, data) {
    const index = profiles.findIndex(profile => profile.id === id);
    if (index === -1) {
        return null;
    }

    profiles[index] = {...data, id};
    return profiles[index];
}
function deleteProfile(id){
    const index = profiles.findIndex(profile => profile.id === id);

    if (index === -1) {
        return null;
    }

    return profiles.splice(index, 1)[0];

}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};