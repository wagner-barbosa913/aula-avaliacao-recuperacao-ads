const modelFilial = require("../../src/model/filial")
const pessoaService =  require ("../../src/service/pessoa")
const generatePassword = require("../../src/fns/generate-password")
const filialService = require("../../src/service/filial")
const { describe } = require("test")

describe("integração dp serviço de filial", async () => {
    beforeAll(() => {
        jest.clearAllMocks();
    })

    test(" Deve buscar a filial pelo ID", async ()=> {
        modelFilial.findByPk.mockResolvedValue({
            id:1,
            name:"filial"
        })
        const resultado = await filialService.FindById(1);
        expect(resultado.name).toBe("filial")

        
    })

     test(" Deve retornar nulo para filial inexistente", async ()=> {
        modelFilial.findByPk.mockResolvedValue(null)


        const resultado = await filialService.FindById(999);
        expect(resultado).toBeNull();
    })

     test(" Deve criar uma filial", async ()=> {
        modelFilial.findByPk.mockResolvedValue({
            id:1,
            name:"filial"
        }); 
        generatePassword.mockReturnValue("senha123")
        pessoaService.Create.mockResolvedValue({
            dataValues:{
                id:1,
                name:"admin filial"
            }
        })


        const resultado = await filialService.Create(
            
            "filial",
            "Rua central",
            "47981939256",
            "filial@email.com"
        );
        expect(resultado.filial.name).toBe("filial");
    })

    test(" Deve criar uma senha para o administrador", async ()=> {
        modelFilial.create.mockResolvedValue({
            id:1,
            name:"filial"
        }); 
        generatePassword.mockReturnValue("senha-gerada")
        pessoaService.Create.mockResolvedValue({
            dataValues:{
                id:1
            
            }
        })


        const resultado = await filialService.Create(
            
            "filial",
            "Rua central",
            "47981939256",
            "filial@email.com"
        );
        expect(resultado.pessoa.password).toBe("senha-gerada");
    })

    test(" Não deve criar filial sem nome", async ()=> {
         await expect(filialService.create(
            "",
            "Rua central",
            "47981939256",
            "filial@email.com"
         )
        ).rejects.toThrow("Favor informar o campo nome")
    })

     test(" Não deve criar filial sem endereço", async ()=> {
         await expect(filialService.create(
            "filial",
            "",
            "47981939256",
            "filial@email.com"
         )
        ).rejects.toThrow("Favor informar o campo endereço")
    })

     test(" Não deve criar filial sem telefone", async ()=> {
         await expect(filialService.create(
            "filial",
            "Rua central",
            "",
            "filial@email.com"
         )
        ).rejects.toThrow("Favor informar o campo telefone")
    })

     test(" Não deve criar filial sem email", async ()=> {
         await expect(filialService.create(
            "filial",
            "Rua central",
            "47981939256",
            ""
         )
        ).rejects.toThrow("Favor informar o campo email")
    })


     test(" Deve atualizar a filial", async ()=> {
         const filial = {
            id=1,
            name:"filial antiga",
            address:"Rua antiga",
            phone:"47980236575",
            email:"antigo@email.com",
            save: jest.fn()
         };

         filial.save.mockResolvedValue(filial);
         modelFilial.findByPk.mockResolvedValue(filial);

         const resultado =  await filialService.Update(
            1,
            "filial nova",
            "Rua agulas negras",
            "4798452548",
            "novo@email.com"

         )
         expect(resultado.name).toBe("filial nova");
         expect(filial.save).toHaveBeenCalled();
    })

    test(" Deve excluir uma filial", async ()=> {
        const filial = {
            id = 1,
            destroy: jest.fn()
        }
        modelFilial.findByPk.mockResolvedValue(filial);
        await filialService.Delete(1);
        expect(filial.destroy).toHaveBeenCalled();
    })

})