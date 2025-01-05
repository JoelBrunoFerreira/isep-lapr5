	## Contents
- [Views](#views)
	- [Introduction](#introduction)
    - [Modelo Domínio](#modelo-domínio)
	- [Nível 1](#nível-1)
		- [Vista Lógica](#vista-lógica)
		- [Vista de Processos](#vista-de-processos)
			- [SSD US722](#ssd-us722)
	- [Nível 2](#nível-2)
		- [Vista Lógica](#vista-lógica-1)
		- [Vista de Processos](#vista-de-processos-1)
			- [SSD US722](#ssd-us722-1)
		- [Vista de Implementação](#vista-de-implementação)
		- [Vista Física](#vista-física)
	- [Nível 3 (Node BE)](#nível-3)
		- [Vista Lógica](#vista-lógica-2)
		- [Vista de Processos](#vista-de-processos-2)
			- [SD US722](#ssd-us722-2)
		- [Vista de Implementação](#vista-de-implementação-1)
		- [Vista Física](#vista-física-1)
	- [Nível 3 (UI)](#nível-3-ui)
		- [Vista Lógica](#vista-lógica-3)
		- [Vista de Implementação](#vista-de-implementação-2)
		- [Vista Física](#vista-física-2)

# Views

## Introduction
Será adotada a combinação de dois modelos de representação arquitetural: C4 e 4+1.

O Modelo de Vistas 4+1 [[Krutchen-1995]](References.md#Kruchten-1995) propõe a descrição do sistema através de vistas complementares permitindo assim analisar separadamente os requisitos dos vários stakeholders do software, tais como utilizadores, administradores de sistemas, project managers, arquitetos e programadores. As vistas são deste modo definidas da seguinte forma:

- Vista lógica: relativa aos aspetos do software visando responder aos desafios do negócio;
- Vista de processos: relativa ao fluxo de processos ou interações no sistema;
- Vista de desenvolvimento: relativa à organização do software no seu ambiente de desenvolvimento;
- Vista física: relativa ao mapeamento dos vários componentes do software em hardware, i.e. onde é executado o software;
- Vista de cenários: relativa à associação de processos de negócio com atores capazes de os espoletar.

O Modelo C4 [[Brown-2020]](References.md#Brown-2020)[[C4-2020]](References.md#C4-2020) defende a descrição do software através de quatro níveis de abstração: sistema, contentor, componente e código. Cada nível adota uma granularidade mais fina que o nível que o antecede, dando assim acesso a mais detalhe de uma parte mais pequena do sistema. Estes níveis podem ser equiparáveis a mapas, e.g. a vista de sistema corresponde ao globo, a vista de contentor corresponde ao mapa de cada continente, a vista de componentes ao mapa de cada país e a vista de código ao mapa de estradas e bairros de cada cidade.
Diferentes níveis permitem contar histórias diferentes a audiências distintas.

Os níveis encontram-se definidos da seguinte forma:
- Nível 1: Descrição (enquadramento) do sistema como um todo;
- Nível 2: Descrição de contentores do sistema;
- Nível 3: Descrição de componentes dos contentores;
- Nível 4: Descrição do código ou partes mais pequenas dos componentes (e como tal, não será abordado neste DAS/SAD).

Pode-se dizer que estes dois modelos se expandem ao longo de eixos distintos, sendo que o Modelo C4 apresenta o sistema com diferentes níveis de detalhe e o Modelo de Vista 4+1 apresenta o sistema de diferentes perspetivas. Ao combinar os dois modelos torna-se possível representar o sistema de diversas perspetivas, cada uma com vários níveis de detalhe.

Para modelar/representar visualmente, tanto o que foi implementado como as ideias e alternativas consideradas, recorre-se à Unified Modeling Language (UML) [[UML-2020]](References.md#UML-2020) [[UMLDiagrams-2020]](References.md#UMLDiagrams-2020).

## Modelo Domínio
![Domain_Model.png](diagramas%2FmodeloDominio%2FDomain_Model.png)

## Nível 1
### Vista Lógica
![N1-VL.png](diagramas%2Fnivel1%2FN1-VL.png)

### Vista de Processos
#### SSD US7.2.2
![SSD_L1.svg](us_docs%2FSprint_3%2FUS_7_2_2%2FSSD_L1.svg)


## Nível 2
### Vista Lógica
![N2_VL.png](diagramas%2Fnivel2%2FN2_VL.png)

### Vista de Processos

#### SSD US7.2.2
![SSD_L2.svg](us_docs%2FSprint_3%2FUS_7_2_2%2FSSD_L2.svg)

### Vista de Implementação
![N2_VI.png](diagramas%2Fnivel2%2FN2_VI.png)

### Vista Física
![N2_VF.png](diagramas%2Fnivel2%2FN2_VF.png)

## Nível 3 (NODE BE)
### Vista Lógica
![N3_VL.png](diagramas%2Fnivel3%2FN3_VL.png)

### Vista de Processos
#### SSD US7.2.2
![SSD_L3.svg](us_docs%2FSprint_3%2FUS_7_2_2%2FSSD_L3.svg)

### Vista de Implementação
![N3_VI.png](diagramas%2Fnivel3%2FN3_VI.png)

## Nível 3 (UI)
### Vista Lógica
![N2_Vista_Logica.png](us_docs%2FSprint_2%2FDiagrams%2FN2_Vista_Logica.png)

### Vista de Implementação
![N2_Vista_Impl.png](us_docs%2FSprint_2%2FDiagrams%2FN2_Vista_Impl.png)


[Home](./Home.md)