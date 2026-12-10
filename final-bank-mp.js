window.STUDY_FINAL_BANK = window.STUDY_FINAL_BANK || {};
window.STUDY_FINAL_BANK.mp = [
  [
    "In an assembly program, which directive indicates the beginning of an offset address in a data or code segment?",
    [
      "ORG",
      "DUP",
      "EQU",
      "END"
    ],
    0,
    "Assembly directives"
  ],
  [
    "Which 8086 instruction pushes a 16-bit general-purpose register onto the stack?",
    [
      "PUSH AX",
      "PUSHA",
      "POPA",
      "PUSHF"
    ],
    0,
    "Stack instructions"
  ],
  [
    "Which 8086 instruction pops the top stack word into the AX register?",
    [
      "PUSHA",
      "POP AX",
      "POPF",
      "PUSH AX"
    ],
    1,
    "Stack instructions"
  ],
  [
    "Which instruction removes a 16-bit value from the stack and places it in the FLAGS register?",
    [
      "PUSHA",
      "PUSHF",
      "POPA",
      "POPF"
    ],
    3,
    "Stack instructions"
  ],
  [
    "When a 16-bit word is pushed onto the 8086 stack, where is the high-order byte stored relative to the new SP?",
    [
      "SP - 2",
      "SP - 1",
      "SP + 1",
      "SP + 2"
    ],
    2,
    "Stack instructions"
  ],
  [
    "When a 16-bit word is popped from the 8086 stack, where is its high-order byte read from relative to SP?",
    [
      "SP - 2",
      "SP - 1",
      "SP + 1",
      "SP + 2"
    ],
    2,
    "Stack instructions"
  ],
  [
    "Which instruction adds 1 to its destination operand?",
    [
      "ADD",
      "INC",
      "DEC",
      "SUB"
    ],
    1,
    "Arithmetic instructions"
  ],
  [
    "Which instruction subtracts 1 from its destination operand?",
    [
      "ADD",
      "INC",
      "SUB",
      "DEC"
    ],
    3,
    "Arithmetic instructions"
  ],
  [
    "Which of the following is an invalid memory-to-memory arithmetic operation on 8086?",
    [
      "ADD DI, [BX]",
      "ADD DI, BX",
      "ADD [DI], BX",
      "ADD [DI], [BX]"
    ],
    3,
    "Arithmetic instructions"
  ],
  [
    "Which instruction adds the carry flag to the arithmetic sum?",
    [
      "ADD",
      "ADC",
      "SBB",
      "CMP"
    ],
    1,
    "Arithmetic instructions"
  ],
  [
    "Which instruction subtracts the source operand and the borrow (carry flag) from the destination?",
    [
      "ADD",
      "ADC",
      "SBB",
      "CMP"
    ],
    2,
    "Arithmetic instructions"
  ],
  [
    "Which instruction can be used to clear selected bits (mask bits) in a binary operand?",
    [
      "AND",
      "OR",
      "XOR",
      "SHL"
    ],
    0,
    "Logical instructions"
  ],
  [
    "Which instruction can be used to set selected bits of a binary operand to 1?",
    [
      "AND",
      "OR",
      "XOR",
      "SHR"
    ],
    1,
    "Logical instructions"
  ],
  [
    "Which instruction toggles selected bits of an operand?",
    [
      "AND",
      "OR",
      "XOR",
      "MOV"
    ],
    2,
    "Logical instructions"
  ],
  [
    "Which 8086 instruction sequence shifts AX left by three positions?",
    [
      "MOV CL, 3; SHL AX, CL",
      "SHL 3, AX",
      "SHR AX, 3",
      "MOV AX, 3"
    ],
    0,
    "Shift instructions"
  ],
  [
    "AL = 10 and BL = 5. After `CMP BL, AL`, what are CF and ZF?",
    [
      "CF=0, ZF=0",
      "CF=0, ZF=1",
      "CF=1, ZF=0",
      "CF=1, ZF=1"
    ],
    2,
    "Comparison and flags"
  ],
  [
    "After `MOV CX, 1234H`, what are the contents of CH and CL?",
    [
      "CH=34H, CL=12H",
      "CH=12H, CL=34H",
      "CH=00H, CL=34H",
      "CH=12H, CL=00H"
    ],
    1,
    "Data movement"
  ],
  [
    "Which group of 8086 instructions does not affect the flags?",
    [
      "Arithmetic operations",
      "Logical operations",
      "Data transfer operations",
      "Shift operations"
    ],
    2,
    "Data movement"
  ],
  [
    "After `MOV AL, 05H`, `MOV BL, 03H`, and `MUL BL`, what is the value in AX?",
    [
      "0005H",
      "5000H",
      "0015H",
      "000FH"
    ],
    3,
    "Multiplication"
  ],
  [
    "For an 8-bit multiplication using `MUL r/m8`, where is the 16-bit product stored?",
    [
      "AL",
      "AX",
      "DX",
      "DX:AX"
    ],
    1,
    "Multiplication"
  ],
  [
    "For unsigned division of a 16-bit value in AX by an 8-bit operand, where are the quotient and remainder stored?",
    [
      "AL = quotient, AH = remainder",
      "AL = remainder, AH = quotient",
      "AX = quotient, DX = remainder",
      "AH = quotient, DL = remainder"
    ],
    0,
    "Division"
  ],
  [
    "In a near CALL, what return information is saved on the stack?",
    [
      "CS only",
      "IP only",
      "CS and IP",
      "FLAGS only"
    ],
    1,
    "Program control"
  ],
  [
    "In a far CALL, what return information is saved on the stack?",
    [
      "IP only",
      "CS only",
      "CS and IP",
      "AX and BX"
    ],
    2,
    "Program control"
  ],
  [
    "Which register pair is saved by an interrupt service routine as part of the 8086 interrupt return context?",
    [
      "DS:ES",
      "CS:IP",
      "AX:BX",
      "SS:SP"
    ],
    1,
    "Interrupts"
  ],
  [
    "Which instruction is illegal because an immediate value cannot be moved directly into a segment register?",
    [
      "MOV AX, 3456H",
      "MOV DS, 3456H",
      "MOV BX, 1234H",
      "MOV AL, 12H"
    ],
    1,
    "Data movement"
  ],
  [
    "Which instruction is illegal because the immediate value does not fit in the 8-bit destination register?",
    [
      "MOV DH, 45H",
      "MOV DH, 456H",
      "MOV AX, 456H",
      "MOV CX, 1234H"
    ],
    1,
    "Data movement"
  ],
  [
    "Which instruction is illegal because the code segment register cannot be loaded directly with MOV?",
    [
      "MOV DS, AX",
      "MOV ES, AX",
      "MOV CS, 1234H",
      "MOV SS, AX"
    ],
    2,
    "Data movement"
  ],
  [
    "Which of the following is a legal 8086 instruction?",
    [
      "MOV [SI], AL",
      "MOV [SI], [DI]",
      "MOV CS, AX",
      "MOV DS, 1234H"
    ],
    0,
    "Data movement"
  ],
  [
    "After `MOV BL, 15` using the default decimal notation, what value is stored in BL?",
    [
      "0FH",
      "15H",
      "21H",
      "10H"
    ],
    0,
    "Data movement"
  ],
  [
    "After `MOV CH, 33` using the default decimal notation, what value is stored in CH?",
    [
      "33H",
      "21H",
      "12H",
      "0CH"
    ],
    1,
    "Data movement"
  ],
  [
    "Which statement about `MOV destination, source` is correct?",
    [
      "It copies the source without changing it",
      "It always changes the flags",
      "It supports memory-to-memory transfers",
      "It swaps the source and destination"
    ],
    0,
    "Data movement"
  ],
  [
    "Compare a near CALL with a far CALL on the 8086. What return information is saved, and why?",
    [],
    null,
    "Program control",
    "essay",
    "A near CALL saves the return IP. A far CALL saves both CS and IP because execution may return to a different code segment. RET or RETF restores the saved return information."
  ],
  [
    "Explain the purpose of the stack in 8086 assembly and describe the roles of PUSH, POP, SP, and SS.",
    [],
    null,
    "Stack instructions",
    "essay",
    "The stack temporarily stores data and return information. PUSH decreases SP and stores a word; POP reads the top word and increases SP. SS identifies the stack segment and SP is the offset of the top of the stack."
  ],
  [
    "Describe how the 8086 uses an interrupt vector and what an interrupt service routine must do before returning.",
    [],
    null,
    "Interrupts",
    "essay",
    "The interrupt type selects an entry in the interrupt vector table containing the handler address. The CPU saves return context, transfers control to the interrupt service routine, and the handler preserves any registers it changes and returns with IRET."
  ],
  [
    "Which of the following 8086 instructions is illegal?",
    [
      "MOV AX, BX",
      "MOV [SI], AL",
      "MOV CS, 1234H",
      "MOV AL, BL"
    ],
    2,
    "8086 instructions"
  ],
  [
    "Which addressing mode does not require a memory access to obtain the operand?",
    [
      "Direct addressing",
      "Register addressing",
      "Based indexed addressing",
      "Relative addressing"
    ],
    1,
    "Addressing modes"
  ],
  [
    "During the 8086/8088 bus cycle, what happens during T1?",
    [
      "The processor outputs the address and activates ALE",
      "The processor completes the cycle",
      "The processor always inserts a wait state",
      "The processor executes an interrupt service routine"
    ],
    0,
    "Processor architecture"
  ],
  [
    "If CS=1000H and IP=1122H, what is the logical address of the next code instruction?",
    [
      "1000:1122",
      "1122:1000",
      "2000:1122",
      "1000:2000"
    ],
    0,
    "Segmented addressing"
  ]
];
