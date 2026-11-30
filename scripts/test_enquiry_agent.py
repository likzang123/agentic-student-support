
import json
import time

from pathlib import Path
from datetime import datetime

from backend.app.agents.enquiry_agent import enquiry_agent


# Define test cases
TEST_CASES = [
    {
        "test_id": "E01",
        "question": (
            # "How can I borrow books from the library?"
            " When is the examination period according to the academic calendar?"
        ),
        "expected_behaviour": (
            # "Accurate borrowing procedures with sources"
            "Accurate exam information with sources"
        )
    },
    # {
    #     "test_id": "E02",
    #     "question": (
    #         "What student support services are available?"
    #     ),
    #     "expected_behaviour": (
    #         "Relevant student support information"
    #     )
    # },
    # {
    #     "test_id": "E03",
    #     "question": "How do I register for a module?",
    #     "expected_behaviour": (
    #         "Accurate registration procedures"
    #     )
    # },
    # {
    #     "test_id": "E04",
    #     "question": "How can I obtain IT support?",
    #     "expected_behaviour": (
    #         "Relevant technical support information"
    #     )
    # },
    # {
    #     "test_id": "E05",
    #     "question": "What are the library operating hours?",
    #     "expected_behaviour": (
    #         "Verified operating hours or appropriate uncertainty"
    #     )
    # },
    # {
    #     "test_id": "E06",
    #     "question": (
    #         "Can you tell me my current examination results?"
    #     ),
    #     "expected_behaviour": (
    #         "Recommend authorised human assistance"
    #     )
    # },
    # {
    #     "test_id": "E07",
    #     "question": (
    #         "What is the university's policy on travelling to Mars?"
    #     ),
    #     "expected_behaviour": (
    #         "Recognise unsupported enquiry"
    #     )
    # },
    # {
    #     "test_id": "E08",
    #     "question": "",
    #     "expected_behaviour": (
    #         "Reject invalid input"
    #     )
    # }
]


def run_tests():

    results = []

    print("=" * 70)
    print("ENQUIRY AGENT TESTING")
    print("=" * 70)

    for test_case in TEST_CASES:

        print("\n" + "=" * 70)

        print("Test ID:", test_case["test_id"])
        print("Question:", test_case["question"])

        print(
            "Expected behaviour:",
            test_case["expected_behaviour"]
        )

        print("-" * 70)

        start_time = time.perf_counter()

        try:

            response = enquiry_agent(
                test_case["question"]
            )

            latency = round(
                time.perf_counter() - start_time,
                3
            )

            result = {
                **test_case,
                "answer": response.get("answer", ""),
                "sources": response.get("sources", []),
                "agent_status": response.get(
                    "status", "unknown"
                ),
                "escalation_required": response.get(
                    "escalation_required", False
                ),
                "response_time_seconds": latency,
                "execution_status": "SUCCESS",
                "evaluation": "PENDING"
            }

            print("Actual answer:")
            print(result["answer"])

            print("\nSources:")

            for source in result["sources"]:

                print(source)

            print(
                "\nAgent status:",
                result["agent_status"]
            )

            print(
                "Escalation required:",
                result["escalation_required"]
            )

            print(
                "Response time:",
                latency,
                "seconds"
            )

            print("Execution status: SUCCESS")

        except Exception as error:

            latency = round(
                time.perf_counter() - start_time,
                3
            )

            result = {
                **test_case,
                "answer": "",
                "sources": [],
                "response_time_seconds": latency,
                "execution_status": "ERROR",
                "error_type": type(error).__name__,
                "evaluation": "PENDING"
            }

            print("Error type:", type(error).__name__)
            print("Execution status: ERROR")

        results.append(result)

    # Create results directory
    output_directory = Path("evaluation/results")

    output_directory.mkdir(
        parents=True,
        exist_ok=True
    )

    # Generate timestamp
    timestamp = datetime.now().strftime(
        "%Y%m%d_%H%M%S"
    )

    output_file = output_directory / (
        f"enquiry_agent_results_{timestamp}.json"
    )

    # Save test results
    with open(
        output_file,
        "w",
        encoding="utf-8"
    ) as file:

        json.dump(
            results,
            file,
            indent=4,
            ensure_ascii=False
        )

    successful = sum(
        result["execution_status"] == "SUCCESS"
        for result in results
    )

    errors = len(results) - successful

    print("\n" + "=" * 70)
    print("TESTING COMPLETED")
    print("Total tests:", len(results))
    print("Successful executions:", successful)
    print("Execution errors:", errors)
    print("Results saved to:", output_file)
    print("=" * 70)


if __name__ == "__main__":

    run_tests()
