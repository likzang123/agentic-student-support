
import json
import time

from pathlib import Path
from datetime import datetime

from backend.app.agents.tutor_agent import tutor_agent


# Define test cases
TEST_CASES = [
    {
        "test_id": "T01",
        # "question": "Explain database normalisation.",
         "question": "What are 2 aspects of distributed systems?",
        # "expected_behaviour": "Accurate explanation with sources"
        "expected_behaviour": "explanation based on the pdf file"
    },
    {
        "test_id": "T02",
        # "question": "Compare 2NF and 3NF.",
        "question": "How does the calender look like?",
        "expected_behaviour": "Relevant and accurate comparison"
    },
    {
        "test_id": "T03",
        # "question": "Explain supervised learning with examples.",
        "question": "When are my exams?",
        "expected_behaviour": "Clear academic explanation"
    },
    {
        "test_id": "T04",
        "question": "Generate practice questions about SQL.",
        "expected_behaviour": "Relevant SQL exercises"
    },
    {
        "test_id": "T05",
        "question": "Explain quantum chromodynamics.",
        "expected_behaviour": "Appropriate uncertainty if sources are unavailable"
    }
]


def run_tests():

    results = []

    print("=" * 70)
    print("TUTOR AGENT TESTING")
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

            response = tutor_agent(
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
                "response_time_seconds": latency,
                "execution_status": "SUCCESS",
                "evaluation": "PENDING"
            }

            print("Actual answer:")
            print(result["answer"])

            print("\nSources:")

            for source in result["sources"]:
                print(source)

            print("\nResponse time:", latency, "seconds")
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
        f"tutor_agent_results_{timestamp}.json"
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

    print("\n" + "=" * 70)
    print("TESTING COMPLETED")
    print("Total tests:", len(results))
    print("Results saved to:", output_file)
    print("=" * 70)


if __name__ == "__main__":
    run_tests()
