export const formateMessageTime = (date) => {
    return new Date(date).toLocaleTimeString("en-us", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
}