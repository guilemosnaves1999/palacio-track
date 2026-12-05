const Validators = {
  isValidUrl(url) {
    if (!url || typeof url !== "string") {
      return false;
    }

    try {
      const parsedUrl = new URL(url);

      return (
        parsedUrl.protocol === "https:" ||
        parsedUrl.protocol === "http:"
      );
    } catch (error) {
      return false;
    }
  },

  isValidMarketplace(marketplace) {
    return CONFIG.MARKETPLACES.includes(marketplace);
  },

  isValidText(value) {
    return (
      typeof value === "string" &&
      value.trim().length > 0
    );
  }
};