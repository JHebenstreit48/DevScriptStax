import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FilteringSorting = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Basics/querying/filteringSorting';

  return (
    <>
      <PageLayout>
        <PageTitle title="Filtering & Sorting" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FilteringSorting;
