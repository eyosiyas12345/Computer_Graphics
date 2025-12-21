%{
#include <stdio.h>
#include <string.h>

%}
/*Set rules*/

IDENTIFIER [A-Za-z_][A-Za-z0-9_]*;

%%
"int"  {printf(" '%s' is a keyword in C\n", yytext);};
"float"  {printf(" '%s' is a keyword in C\n", yytext);};
"double"  {printf(" '%s' is a keyword in C\n", yytext);};
"string"  {printf(" '%s' is a keyword in C\n", yytext);};
"bool"  {printf(" '%s' is a keyword in C\n", yytext);};
"boolean"  {printf(" '%s' is a keyword in C\n", yytext);};
"main"  {printf(" '%s' is a keyword in C\n", yytext);};
"void"  {printf(" '%s' is a keyword in C\n", yytext);};
"break"  {printf(" '%s' is a keyword in C\n", yytext);};
"continue"  {printf(" '%s' is a keyword in C\n", yytext);};
"label"  {printf(" '%s' is a keyword in C\n", yytext);};
"goto"  {printf(" '%s' is a keyword in C\n", yytext);};
"return"  {printf(" '%s' is a keyword in C\n", yytext);};
"struct"  {printf(" '%s' is a keyword in C\n", yytext);};
"class"  {printf(" '%s' is a keyword in C\n", yytext);};
"object"  {printf(" '%s' is a keyword in C\n", yytext);};
"if"  {printf(" '%s' is a keyword in C\n", yytext);};
"else"  {printf(" '%s' is a keyword in C\n", yytext);};
"if else"  {printf(" '%s' is a keyword in C\n", yytext);};
"while"  {printf(" '%s' is a keyword in C\n", yytext);};
"for"  {printf(" '%s' is a keyword in C\n", yytext);};
"do"  {printf(" '%s' is a keyword in C\n", yytext);};
"sign"  {printf(" '%s' is a keyword in C\n", yytext);};
"unsign"  {printf(" '%s' is a keyword in C\n", yytext);};
"switch"  {printf(" '%s' is a keyword in C\n", yytext);};
"case"  {printf(" '%s' is a keyword in C\n", yytext);};
"default"  {printf(" '%s' is a keyword in C\n", yytext);};
"register"  {printf(" '%s' is a keyword in C\n", yytext);};
"static"  {printf(" '%s' is a keyword in C\n", yytext);};

{IDENTIFIER} {printf("is an identifier %s\n", yytext);};
[0-9]+  {printf(" '%s' is a number\n", yytext);};
[Cc]  {printf("Closing the program.\n", yytext); return 0;};
[ \t\n]  ; /* Ignore whitespace */
.  {printf(" '%s' is an invalid input\n", yytext);};
%%

int main(void) {
  printf("\nEnter keyword, identifier or number \n then I will evaluate what it is.:\n ! press C to close\n  ");
    yylex(); /* Start the analysis */
    return 0;
}

int yywrap(void) {
    return 1;
}
