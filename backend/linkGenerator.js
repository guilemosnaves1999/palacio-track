const LinkGenerator = {
  generate(data) {
    if (!data) {
      throw new Error("Dados não informados.");
    }

    if (!Validators.isValidText(data.name)) {
      throw new Error("Informe o nome da campanha.");
    }

    if (!Validators.isValidMarketplace(data.marketplace)) {
      throw new Error("Marketplace inválido.");
    }

    if (!Validators.isValidUrl(data.originalUrl)) {
      throw new Error("Informe uma URL válida.");
    }

    return {
      id: Utilities.getUuid(),
      name: data.name.trim(),
      marketplace: data.marketplace,
      originalUrl: data.originalUrl.trim(),
      createdAt: new Date().toISOString(),
      status: "ativo"
    };
  }
};