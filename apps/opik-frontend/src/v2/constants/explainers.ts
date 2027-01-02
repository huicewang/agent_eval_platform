import { Explainer } from "@/types/shared";
import {
  EXPLAINER_ID,
  EXPLAINERS_MAP as BASE_EXPLAINERS,
} from "@/constants/explainers";

export { EXPLAINER_ID };

export const EXPLAINERS_MAP: Record<EXPLAINER_ID, Explainer> = {
  ...BASE_EXPLAINERS,
  [EXPLAINER_ID.i_created_a_project_now_what]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.i_created_a_project_now_what],
  },
  [EXPLAINER_ID.what_are_traces]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.what_are_traces],
  },
  [EXPLAINER_ID.what_are_threads]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.what_are_threads],
  },
  [EXPLAINER_ID.whats_online_evaluation]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_online_evaluation],
  },
  [EXPLAINER_ID.i_added_traces_to_an_test_suite_now_what]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.i_added_traces_to_an_test_suite_now_what],
  },
  [EXPLAINER_ID.i_added_items_to_a_dataset_now_what]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.i_added_items_to_a_dataset_now_what],
  },
  [EXPLAINER_ID.hows_the_cost_estimated]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.hows_the_cost_estimated],
  },
  [EXPLAINER_ID.hows_the_thread_cost_estimated]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.hows_the_thread_cost_estimated],
  },
  [EXPLAINER_ID.what_is_the_cost_center]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.what_is_the_cost_center],
  },
  [EXPLAINER_ID.whats_that_prompt_select]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_that_prompt_select],
  },
  [EXPLAINER_ID.what_are_annotation_queues]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.what_are_annotation_queues],
  },
  [EXPLAINER_ID.whats_an_experiment]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_an_experiment],
  },
  [EXPLAINER_ID.whats_a_prompt_commit]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_a_prompt_commit],
  },
  [EXPLAINER_ID.what_are_experiment_items]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.what_are_experiment_items],
  },
  [EXPLAINER_ID.whats_the_experiment_configuration]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_the_experiment_configuration],
  },
  [EXPLAINER_ID.what_does_it_mean_to_compare_my_experiments]: {
    ...BASE_EXPLAINERS[
      EXPLAINER_ID.what_does_it_mean_to_compare_my_experiments
    ],
  },
  [EXPLAINER_ID.whats_a_test_suite]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_a_test_suite],
  },
  [EXPLAINER_ID.whats_the_prompt_library]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_the_prompt_library],
  },
  [EXPLAINER_ID.how_do_i_use_this_prompt]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.how_do_i_use_this_prompt],
  },
  [EXPLAINER_ID.what_are_commits]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.what_are_commits],
  },
  [EXPLAINER_ID.how_do_i_write_my_prompt]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.how_do_i_write_my_prompt],
  },
  [EXPLAINER_ID.what_happens_if_i_edit_my_prompt]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.what_happens_if_i_edit_my_prompt],
  },
  [EXPLAINER_ID.whats_the_playground]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_the_playground],
  },
  [EXPLAINER_ID.whats_an_optimization_run]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_an_optimization_run],
  },
  [EXPLAINER_ID.why_would_i_compare_commits]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.why_would_i_compare_commits],
  },
  [EXPLAINER_ID.whats_the_optimizer]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_the_optimizer],
  },
  [EXPLAINER_ID.what_are_trial_items]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.what_are_trial_items],
  },
  [EXPLAINER_ID.metric_equals]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_equals],
  },
  [EXPLAINER_ID.metric_contains]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_contains],
  },
  [EXPLAINER_ID.metric_regex_match]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_regex_match],
  },
  [EXPLAINER_ID.metric_is_json]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_is_json],
  },
  [EXPLAINER_ID.metric_levenshtein]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_levenshtein],
  },
  [EXPLAINER_ID.metric_sentence_bleu]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_sentence_bleu],
  },
  [EXPLAINER_ID.metric_corpus_bleu]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_corpus_bleu],
  },
  [EXPLAINER_ID.metric_rouge]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_rouge],
  },
  [EXPLAINER_ID.metric_hallucination]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_hallucination],
  },
  [EXPLAINER_ID.metric_g_eval]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_g_eval],
  },
  [EXPLAINER_ID.metric_moderation]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_moderation],
  },
  [EXPLAINER_ID.metric_usefulness]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_usefulness],
  },
  [EXPLAINER_ID.metric_answer_relevance]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_answer_relevance],
  },
  [EXPLAINER_ID.metric_context_precision]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_context_precision],
  },
  [EXPLAINER_ID.metric_context_recall]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.metric_context_recall],
  },
  [EXPLAINER_ID.prompt_generation_learn_more]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.prompt_generation_learn_more],
  },
  [EXPLAINER_ID.prompt_improvement_learn_more]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.prompt_improvement_learn_more],
  },
  [EXPLAINER_ID.prompt_improvement_optimizer]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.prompt_improvement_optimizer],
  },
  [EXPLAINER_ID.whats_an_alert]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_an_alert],
  },
  [EXPLAINER_ID.what_are_dashboards]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.what_are_dashboards],
  },
  [EXPLAINER_ID.whats_the_optimization_config]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_the_optimization_config],
  },
  [EXPLAINER_ID.whats_the_metric_settings]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_the_metric_settings],
  },
  [EXPLAINER_ID.whats_the_algorithm_settings]: {
    ...BASE_EXPLAINERS[EXPLAINER_ID.whats_the_algorithm_settings],
  },
};
