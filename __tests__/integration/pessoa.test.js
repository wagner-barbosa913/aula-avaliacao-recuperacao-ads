const pessoaService = require("../../src/service/pessoa");

describe("Pessoa service", () => {
    test("Deve listar pessoas", async () => {
        const resultado = await pessoaService.findAll(1);

        expect(resultado).toBeDefined();
    });

    test("Deve buscar pessoa por id", async () => {
        const resultado = await pessoaService.findById(1, 1);

        expect(resultado).toBeDefined();
    });

    test("Não deve criar pessoa sem nome", async () => {
        await expect(
            pessoaService.create(
                1,
                "",
                "teste@email.com",
                "123456",
                "employee"
            )
        ).rejects.toThrow();
    });

    test("Não deve criar pessoa sem email", async () => {
        await expect(
            pessoaService.create(
                1,
                "Pessoa Teste",
                "",
                "123456",
                "employee"
            )
        ).rejects.toThrow();
    });

    test("Não deve criar pessoa sem senha", async () => {
        await expect(
            pessoaService.create(
                1,
                "Pessoa Teste",
                "teste@email.com",
                "",
                "employee"
            )
        ).rejects.toThrow();
    });
});