const CrazyGames = { SDK: {

    game: {

        isInstantMultiplayer: false,
        settings: { disableChat: false, muteAudio: false },
        inviteParams: { roomName: undefined },

        gameplayStop() { console.log("[[[CrazyGames Gameplay Start]]]"); },
        gameplayStart() { console.log("[[[CrazyGames Gameplay Stop]]]"); },

        inviteLink(obj) { return `${window.origin}?RoomName=${obj.roomName}`; },
        loadingStop() { console.log("[[[CrazyGames Loading Start]]]"); },
        loadingStart() { console.log("[[[CrazyGames Loading Stop]]]"); },

        leftRoom() { console.log("[[[CrazyGames LeftRoom]]]"); },

        // this aquí es `game` (porque se llama como sdk.game.updateRoom())
        updateRoom(obj) {
            this.inviteParams.roomName = obj.roomId;
            console.log("[[[CrazyGames UpdateRoom]]]");
        },

        addJoinRoomListener(cb) { console.log("[[[CrazyGames Join Room Listener]]]"); },
        addSettingsChangeListener(cb) { console.log("[[[CrazyGames Setting Listener Changed]]]"); }

    },

    banner: {

        requestResponsiveBanner(id) {
            return new Promise((res) => setTimeout(() => { console.log("[[[CrazyGames New Responsive Banner]]]"); res(); }, 1));
        },
        clearAllBanners(id) {
            return new Promise((res) => setTimeout(() => { console.log("[[[CrazyGames Clear All Banner]]]"); res(); }, 1));
        },
        requestBanner(id) {
            return new Promise((res) => setTimeout(() => { console.log("[[[CrazyGames New Banner]]]"); res(); }, 1));
        }

    },

    ad: {

        requestAd(type, obj) {
            return new Promise((res) => setTimeout(() => { console.log(`[[[CrazyGames New ${type} Ad]]]`); res(); }, 1));
        }

    },

    user: { isUserAccountAvailable: false,
        
        getUser() {
            return new Promise((res) => setTimeout(() => { res({ username: "user" }); }, 1));
        }

    },

    init() {
        return new Promise((res) => setTimeout(() => {
            const query = new URLSearchParams(window.location.search);
            this.game.inviteParams.roomName = query.get("RoomName");
            console.log("[[[CrazyGames Init]]]"); res();
        }, 1));
    }

}};

window.CrazyGames = CrazyGames;