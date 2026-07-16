const { describe } = require("test");
const generatePassword = require ("../../src/fns/generate-password");

describe ('teste unitario da função generatePassword', ()=> {
        test('deve retornar uma string', async ()  => {
            const senha = await  generatePassword()

            
            expect(typeof senha).toBe('string')
        })

        
        test('deve gerar uma senha com o tamanho esperado', () => {
            const senha = generatePassword(16)

            expect(senha.length).toBe(32)
            
        })

        test('deve gerar uma senha diferente a cada execução', () => {
            const senha1 = await generatePassword();
            const senha2 = await generatePassword();

            expect(senha1).not.toBe(senha2)
        })

        test('deve retornar uma string vazia quando o tamanho for 0', () => {
            const senha = generatePassword(0)

            expect(senha).toBe("")
            
        })


        

    })