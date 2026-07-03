import eslint from '@eslint/js'// Configuração base do ESLint
import { defineConfig } from 'eslint/config'// Função para criar a configuração Flat Config
import eslintPluginImport from 'eslint-plugin-import'// Plugin para validação dos imports
import prettierPlugin from 'eslint-plugin-prettier'// Plugin que integra o Prettier ao ESLintt
import tseslint from 'typescript-eslint'// Configurações recomendadas para TypeScrip

// Exporta a configuração do ESLint
const config = defineConfig(

  // Arquivos e pastas ignorados pelo ESLint
  {
    ignores: [
      'dist/**',
      'node_modules/**',
      'src/_experiments/**'
    ]
  },  
  eslint.config.recommended,// Regras recomendadas do JavaScript  
  tseslint.config.strictTypeChecked,// Regras mais rigorosas para TypeScript  
  tseslint.config.stylisticTypeChecked,// Regras de estilo para TypeScript
  {
    // Configurações da linguagem
    languageOptions: {
      parserOptions: {

        // Permite alguns arquivos fora do tsconfig principal
        projectService: {
          allowDefaultProject: [
            '*.js',
            '*.mjs',
            'vitest.config.ts'
          ]
        },
        tsconfigRootDir: import.meta.dirname// Diretório base do tsconfig
      },      
      sourceType: 'module',// Utiliza módulos ES

      // Variáveis globais disponíveis
      globals: {
        node: true
      }
    },

    //<<<<<<<<<< Plugins utilizados >>>>>>>>>>>>
    plugins: {
      import: eslintPluginImport,
      prettier: prettierPlugin
    },

    //<<<<<<<<< Configuração do resolvedor de imports >>>>>>>>>>
    settings: {
      'import/resolver': {
        node: {
          extensions: [
            '.js',
            '.jsx',
            '.ts',
            '.tsx'
          ]
        }
      }
    },

    // <<<<<<<< Regras personalizadas >>>>>>>>>>
    rules: {    
      ...prettierPlugin.configs.recommended.rules,// Regras recomendadas do Prettier 
      ...eslintPluginImport.configs.recommended.rules,// Regras recomendadas do plugin Import
      ...eslintPluginImport.configs.typescript.rules,
      '@typescript-eslint/no-extraneous-class': 'off',// Permite classes apenas estáticas      
      '@typescript-eslint/interface-name-prefix': 'off',// Permite qualquer nome de interface      
      'import/no-absolute-path': 'error',// Impede imports por caminho absoluto      
      '@typescript-eslint/no-explicit-any': 'off',// Permite uso do tipo any      
      '@typescript-eslint/no-namespace': 'off',// Permite namespaces

      // Exige linha em branco entre membros da classe
      'lines-between-class-members': [
        'error',
        'always'
      ],
      // Detecta variáveis não utilizadas
      '@typescript-eslint/no-unused-vars': [
        'error',
        {         
          argsIgnorePattern: '_',// Ignora parâmetros iniciados por _
          varsIgnorePattern: '_',// Ignora variáveis iniciadas por _        
          caughtErrorsIgnorePattern: '_'// Ignora erros capturados iniciados por _
        }
      ],      
      'import/no-unresolved': 'off',// Desativa validação de imports não encontrados      
      'import/named': 'off',// Desativa validação de nomes exportados      
      'import/order': [// Organiza automaticamente os imports
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling', 'index']
          ],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true
          }
        }
      ]
    }
  }
)

export default config