from behave import given, when, then
from src.calculadora import Calculadora


@given("que iniciei a calculadora")
def step_iniciei_calculadora(context):
    context.calc = Calculadora()


@when("somo {a:d} e {b:d}")
def step_somar(context, a, b):
    context.resultado = context.calc.somar(a, b)


@then("o resultado deve ser {resultado_esperado:d}")
def step_verificar_resultado(context, resultado_esperado):
    assert context.resultado == resultado_esperado, \
        f"Esperado {resultado_esperado}, mas obtido {context.resultado}"
