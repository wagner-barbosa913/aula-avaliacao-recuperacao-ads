const pessoaService = require("../../src/service/pessoa")
const pessoaApi = require ("../../src/api/pessoa")
const { describe } = require("test");
const filial = require("../../src/model/filial");

describe("Teste de API Para pessoa", ()=>{
    let res;

    beforeEach(() => {
        jest.clearAllMocks();

        res = {
            status: jest.fn().mockReturnThis(),
            send: jest.fn().mockReturnThis()
        };
    })

    test("Deve buscar os dados da pessoa", async => {
        const req = {
            session:{
                id:1,
                fililalId:2
            }
        };
        pessoaService.FindById.mockResolvedValue({
            id:1,
            name:"Wagner"
        });
        await pessoaApi.FindById(req, res);
        expect(res.status).toHaveBennCalledwith(200);
        expect(res.send).toHaveBennCalledwith({
            pessoa: {
                id:1,
                name:"wagner"
            }
        })
    })


    
})